describe('sound utility mute/unmute and ambient music control', () => {
  let mockGain;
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

    const createdGains = [];
    mockAudioCtx = {
      state: 'running',
      currentTime: 0,
      destination: {},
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
    mockGain = () => createdGains[0];
  });

  afterEach(() => {
    sound.stopAmbientMusic();
    jest.useRealTimers();
    delete window.AudioContext;
  });

  test('muting while music is playing ramps music gain to 0 without stopping playback', () => {
    expect(sound.startAmbientMusic()).toBe(true);
    expect(sound.isAmbientMusicPlaying()).toBe(true);

    const musicGain = mockGain();
    expect(musicGain.gain.linearRampToValueAtTime).toHaveBeenCalledWith(0.28, 1.5);

    mockAudioCtx.currentTime = 2;
    sound.setSoundEnabled(false);

    expect(sound.isSoundEnabled()).toBe(false);
    expect(sound.isAmbientMusicPlaying()).toBe(true);
    expect(musicGain.gain.cancelScheduledValues).toHaveBeenCalledWith(2);
    expect(musicGain.gain.linearRampToValueAtTime).toHaveBeenLastCalledWith(0, 2.08);
    expect(musicGain.gain.value).toBe(0);
  });

  test('unmuting while music is playing restores music gain', () => {
    sound.startAmbientMusic();
    const musicGain = mockGain();

    mockAudioCtx.currentTime = 2;
    sound.setSoundEnabled(false);
    expect(musicGain.gain.value).toBe(0);

    mockAudioCtx.currentTime = 4;
    sound.setSoundEnabled(true);

    expect(sound.isSoundEnabled()).toBe(true);
    expect(sound.isAmbientMusicPlaying()).toBe(true);
    expect(musicGain.gain.cancelScheduledValues).toHaveBeenCalledWith(4);
    expect(musicGain.gain.setValueAtTime).toHaveBeenLastCalledWith(0, 4);
    expect(musicGain.gain.linearRampToValueAtTime).toHaveBeenLastCalledWith(0.28, 4.15);
    expect(musicGain.gain.value).toBe(0.28);
  });

  test('starting ambient music while muted keeps music gain at 0', () => {
    sound.setSoundEnabled(false);
    expect(sound.startAmbientMusic()).toBe(true);
    expect(sound.isAmbientMusicPlaying()).toBe(true);

    const musicGain = mockGain();
    expect(musicGain.gain.setValueAtTime).toHaveBeenCalledWith(0, 0);
    expect(musicGain.gain.linearRampToValueAtTime).not.toHaveBeenCalled();
  });

  test('stopping ambient music while muted does not call exponentialRampToValueAtTime', () => {
    sound.setSoundEnabled(false);
    sound.startAmbientMusic();
    const musicGain = mockGain();

    sound.stopAmbientMusic();

    expect(sound.isAmbientMusicPlaying()).toBe(false);
    expect(musicGain.gain.exponentialRampToValueAtTime).not.toHaveBeenCalled();
    expect(musicGain.gain.setValueAtTime).toHaveBeenLastCalledWith(0, 0);
  });

  test('stopping ambient music while audible fades out smoothly', () => {
    sound.startAmbientMusic();
    const musicGain = mockGain();

    mockAudioCtx.currentTime = 3;
    sound.stopAmbientMusic();

    expect(sound.isAmbientMusicPlaying()).toBe(false);
    expect(musicGain.gain.cancelScheduledValues).toHaveBeenCalledWith(3);
    expect(musicGain.gain.exponentialRampToValueAtTime).toHaveBeenCalledWith(0.0001, 3.6);
  });
});
