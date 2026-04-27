// data/projects.ts
export type ProjectType = {
    id: string;
    title: string;
    description: string;
    type: string;
    neonColor: string;
    shadowColor: string;
    link: string;
    tech?: string[]; // <--- เพิ่มตรงนี้ (ใส่ ? ไว้เผื่อบางอันไม่มีจะได้ไม่ Error)
};

export const projectsData: ProjectType[] = [
    {
        id: "LOG_001",
        title: 'รายรับรายจ่าย v0.1',
        description: 'โจทย์ HTML พื้นฐาน ก็แค่เอาไว้จด.',
        type: 'CODE_DUMP',
        neonColor: 'border-zzz-neon-cyan text-zzz-neon-cyan',
        shadowColor: 'hover:shadow-[-6px_6px_0_#21a4a7]',
        link: '/projects/web-app-01/index.html',
        tech: ['HTML', 'CSS', 'Vanilla JS'], // <--- ใส่ข้อมูล
    },
    {
        id: "FLA_003",
        title: 'Space Shooter Mini',
        description: 'เล่นขำๆ ตอนงานการไม่ทำ (Flutter/Flame).',
        type: 'GAME_DATA',
        neonColor: 'border-zzz-neon-green text-zzz-neon-green',
        shadowColor: 'hover:shadow-[-6px_6px_0_#d6f633]',
        link: '/projects/flutter-game/index.html',
        tech: ['Flutter', 'Flame Engine', 'Dart'],
    },
    {
        id: "ANI_042",
        title: 'ฉันคือใครในอนิเมะ! ✨',
        description: 'ระบบสุ่มกาชาตัวละครผ่าน Jikan API (MyAnimeList) พร้อมโหมดเกมแปะหน้าผาก.',
        type: 'API_APP',
        neonColor: 'border-zzz-neon-pink text-zzz-neon-pink',
        shadowColor: 'hover:shadow-[-6px_6px_0_#ee4266]',
        link: '/projects/anime-randomizer/index.html',
        tech: ['HTML', 'CSS', 'JavaScript', 'Jikan API'],
    },
];