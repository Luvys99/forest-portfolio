import { describe, expect, it } from 'vitest';
import { bgmFor } from './bgm';

describe('bgmFor', () =>
{
    it('숲은 엘로딘, 점프맵은 에스페라', () =>
    {
        expect(bgmFor('Forest').src).toBe('audio/elodin.mp3');
        expect(bgmFor('Sky').src).toBe('audio/esfera.mp3');
    });

    it('씬을 모르면 숲의 곡을 쓴다', () =>
    {
        expect(bgmFor()).toBe(bgmFor('Forest'));
        expect(bgmFor('Unknown')).toBe(bgmFor('Forest'));
    });
});
