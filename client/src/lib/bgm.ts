// 장면마다 다른 배경음악 (출처 표기는 소개 팝업과 README에도 같이 보여 준다)
export type BgmTrack = {
    src: string;
    title: string;
};

// 넥슨 게임 IP 사용 가이드: 출처(넥슨, 게임명)와 게임 유튜브 채널 링크를 적고, 공식 콘텐츠로 오인되지 않게 한다
export const BGM_CREDIT = {
    label: '넥슨 / 메이플스토리',
    url: 'https://www.youtube.com/@MapleStoryKR',
    notice: '넥슨 공식 콘텐츠가 아닙니다'
};

const FOREST: BgmTrack = { src: 'audio/elodin.mp3', title: '엘로딘' };
const SKY: BgmTrack = { src: 'audio/esfera.mp3', title: '에스페라' };

// 씬 이름(Phaser scene key) → 곡
const BY_SCENE: Record<string, BgmTrack> = {
    Forest: FOREST,
    Sky: SKY
};

// 모르는 씬이면 처음 들어오는 숲의 곡을 쓴다
export function bgmFor (sceneKey?: string): BgmTrack
{
    return (sceneKey && BY_SCENE[sceneKey]) || FOREST;
}
