describe('sound utility masterGain mute/unmute and ambient music control', () => {
  let createdGains;
  let mockAudioCtx;
  let sound;

  beforeEach(() => {
    jest.resetModules();
    jest.useFakeTimers();

    const makeGainNode = () => {
      const gainParam = {
        value: 1,
        setValueAtTime: jest.fn((v) => {
          gainParam.value = v;
        }),
        linearRampToValueAtTime: jest.fn((v) => {
          gainParam.value = v;
        }),
        exponentialRampToValueAtTime: jest.fn((v) => {
          gainParam.value = v;
        }),
        cancelScheduledValues: jest.fn(),
        cancelAndHoldAtTime: jest.fn(),
      };
      return {
        gain: gainParam,
        connect: jest.fn(),
        disconnect: jest.fn(),
      };
    };

    const makeOscillator = () => ({
      type: 'sine',
      frequency: {
        setValueAtTime: jest.fn(),
        exponentialRampToValueAtTime: jest.fn(),
      },
      detune: {
        setValueAtTime: jest.fn(),
      },
      connect: jest.fn(),
      start: jest.fn(),
      stop: jest.fn(),
    });

    const makeFilter = () => ({
      type: 'lowpass',
      Q: { value: 0 },
      frequency: {
        setValueAtTime: jest.fn(),
        linearRampToValueAtTime: jest.fn(),
      },
      connect: jest.fn(),
    });

    createdGains = [];
    mockAudioCtx = {
      state: 'running',
      currentTime: 0,
      destination: { id: 'destination' },
      resume: jest.fn(() => Promise.resolve()),
      createGain: jest.fn(() => {
        const node = makeGainNode();
        createdGains.push(node);
        return node;
      }),
      createOscillator: jest.fn(makeOscillator),
      createBiquadFilter: jest.fn(makeFilter),
    };

    window.AudioContext = jest.fn(() => mockAudioCtx);
    sound = require('./sound');
  });

  afterEach(() => {
    sound.stopAmbientMusic();
    jest.useRealTimers();
    delete window.AudioContext;
  });

  test('routes music through masterGain and physically disconnects on mute without stopping playback', () => {
    expect(sound.startAmbientMusic()).toBe(true);
    expect(sound.isAmbientMusicPlaying()).toBe(true);

    const masterGain = createdGains[0];
    const musicGain = createdGains[1];
    expect(masterGain.connect).toHaveBeenCalledWith(mockAudioCtx.destination);
    expect(musicGain.connect).toHaveBeenCalledWith(masterGain);
    expect(musicGain.gain.linearRampToValueAtTime).toHaveBeenCalledWith(0.28, 1.5);

    mockAudioCtx.currentTime = 2;
    sound.setSoundEnabled(false);

    expect(sound.isSoundEnabled()).toBe(false);
    expect(sound.isAmbientMusicPlaying()).toBe(true);
    expect(masterGain.gain.cancelAndHoldAtTime).toHaveBeenCalledWith(2);
    expect(masterGain.gain.linearRampToValueAtTime).toHaveBeenLastCalledWith(0, 2.025);
    expect(masterGain.gain.setValueAtTime).toHaveBeenLastCalledWith(0, 2.025);
    expect(masterGain.disconnect).not.toHaveBeenCalled();

    jest.advanceTimersByTime(45);
    expect(masterGain.disconnect).toHaveBeenCalledTimes(1);
  });

  test('unmuting reconnects masterGain and smoothly ramps gain back to 1', () => {
    sound.startAmbientMusic();
    const masterGain = createdGains[0];

    mockAudioCtx.currentTime = 2;
    sound.setSoundEnabled(false);
    jest.advanceTimersByTime(45);
    expect(masterGain.disconnect).toHaveBeenCalledTimes(1);

    mockAudioCtx.currentTime = 4;
    sound.setSoundEnabled(true);

    expect(sound.isSoundEnabled()).toBe(true);
    expect(sound.isAmbientMusicPlaying()).toBe(true);
    expect(masterGain.connect).toHaveBeenCalledTimes(2);
    expect(masterGain.gain.cancelAndHoldAtTime).toHaveBeenLastCalledWith(4);
    expect(masterGain.gain.linearRampToValueAtTime).toHaveBeenLastCalledWith(1, 4.08);
    expect(masterGain.gain.value).toBe(1);
  });

  test('rapid mute then unmute cancels pending disconnect', () => {
    sound.startAmbientMusic();
    const masterGain = createdGains[0];

    sound.setSoundEnabled(false);
    jest.advanceTimersByTime(15);
    sound.setSoundEnabled(true);
    jest.advanceTimersByTime(100);

    expect(masterGain.disconnect).not.toHaveBeenCalled();
    expect(masterGain.gain.value).toBe(1);
  });

  test('starting ambient music while muted keeps masterGain disconnected at 0', () => {
    sound.setSoundEnabled(false);
    expect(sound.startAmbientMusic()).toBe(true);
    expect(sound.isAmbientMusicPlaying()).toBe(true);

    const masterGain = createdGains[0];
    const musicGain = createdGains[1];
    expect(masterGain.gain.value).toBe(0);
    expect(masterGain.connect).not.toHaveBeenCalled();
    expect(musicGain.connect).toHaveBeenCalledWith(masterGain);

    sound.setSoundEnabled(true);
    expect(masterGain.connect).toHaveBeenCalledWith(mockAudioCtx.destination);
    expect(masterGain.gain.value).toBe(1);
  });

  test('muting while AudioContext is suspended immediately zeros and disconnects masterGain', () => {
    sound.startAmbientMusic();
    const masterGain = createdGains[0];
    mockAudioCtx.state = 'suspended';

    sound.setSoundEnabled(false);

    expect(masterGain.gain.value).toBe(0);
    expect(masterGain.disconnect).toHaveBeenCalledTimes(1);
  });

  test('stopping ambient music fades out musicGain without disconnecting masterGain', () => {
    sound.startAmbientMusic();
    const masterGain = createdGains[0];
    const musicGain = createdGains[1];

    mockAudioCtx.currentTime = 3;
    sound.stopAmbientMusic();

    expect(sound.isAmbientMusicPlaying()).toBe(false);
    expect(musicGain.gain.exponentialRampToValueAtTime).toHaveBeenCalledWith(0.0001, 3.6);
    expect(masterGain.disconnect).not.toHaveBeenCalled();
  });
});
