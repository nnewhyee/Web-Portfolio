const highlights = [
    {
        title: "2025 Notion 공식 대학 홍보대사",
        description: "Notion Campus Leader 2기 [강의 4회 · 컨설팅 5회 진행]",
        tags: ["Notion", "Ambassador", "Lecture"],
        link: "https://www.notion.so/2025-Notion-Campus-Leader-2-4-5-1fdf1a12b4fa80d0ac43f9f3ff410c38?pvs=21",
    },
    {
        title: "2024 Tumblbug 크라우드 펀딩",
        description: "어드벤트 다이어리 프로젝트 [716만원 달성]",
        tags: ["Funding", "Biz", "Success"],
        link: "https://www.notion.so/2024-Tumblbug-716-1a6f1a12b4fa80648a03c08ea3000076?pvs=21",
    },
    {
        title: "2024 수도권 SCOUT 서포터즈",
        description: "창업 지원 서포터즈 1-2기 [2기 우수 서포터즈 선정]",
        tags: ["Startup", "Supporters", "Award"],
        link: "https://www.notion.so/2024-SCOUT-1-2-2-20-3-9da1958966824c80b8d5666d5abb53c7?pvs=21",
    },
    {
        title: "2024 GDSC INHA HR Team Lead",
        description: "Google Developer Student Clubs [임원 채용 프로세스 구축]",
        tags: ["Leadership", "GDSC", "HR"],
        link: "https://www.notion.so/2024-Google-Developer-Student-Clubs-INHA-HR-Team-Lead-12c454d422df4a328a25c8b2abd9ede0?pvs=21",
    },
    {
        title: "2024 협업 툴 기초 특강",
        description: "『대체불가 팀원의 Notion 활용법』 [강의 만족도 4.6]",
        tags: ["Notion", "Lecture", "Satisfied"],
        link: "https://www.notion.so/2024-Notion-4-6-81ca4212a4304a31bb07d52dcfad59cc?pvs=21",
    },
    {
        title: "2023 인하대 문제해결 프로젝트",
        description: "기업/사회 공학 문제해결프로젝트 [동상 수상]",
        tags: ["Award", "Problem Solving", "Inha"],
        link: "https://www.notion.so/2023-e18d7de0fa9745b0a3b1b93a3778ae6b?pvs=21",
    },
    {
        title: "2023 하나은행 소셜벤처 유니버시티",
        description: "소셜벤처 창업 교육 [베타테스터 모집 CVR 19% 달성]",
        tags: ["Startup", "Marketing", "CVR"],
        link: "https://www.notion.so/2023-CVR-19-5d22be1b6c3949a39a6f0fd6b129f1f2?pvs=21",
    },
    {
        title: "2023 대학연합 아이디어톤 CONNECT",
        description: "제1회 CONNECT [참가자 80명 규모 행사 기획·운영]",
        tags: ["Event", "Planning", "Operation"],
        link: "https://www.notion.so/2023-1-CONNECT-80-584cdb770dba4c539a1b881d064525d4?pvs=21",
    },
    {
        title: "2023 Inha Venture Club 27기 회장",
        description: "인하대 창업 동아리 [부원 펀딩 총 2240만원 달성]",
        tags: ["Leadership", "Startup", "Funding"],
        link: "https://www.notion.so/2023-Inha-Venture-Club-27-2240-a3bff89854cf4335bfb39dc1318d8060?pvs=21",
    },
    {
        title: "2022 대학연합창업캠프",
        description: "start-up with metaverse [장려상 수상]",
        tags: ["Award", "Metaverse", "Startup"],
        link: "https://www.notion.so/2022-4-start-up-with-metaverse-c016644c7b8f4dd487eecec9f88899b1?pvs=21",
    },
];

function Projects() {
    return (
        <section className="section" id="projects">
            <div className="section-inner">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">Highlights</p>
                        <h2>주요성과</h2>
                    </div>
                </div>

                <div className="project-grid">
                    {highlights.map((item) => (
                        <article className="project-card" key={item.title}>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <div className="tag-list">
                                {item.tags.map((tag) => (
                                    <span key={tag}>{tag}</span>
                                ))}
                            </div>
                            <a
                                className="card-link"
                                href={item.link}
                                target="_blank"
                                rel="noreferrer"
                            >
                                자세히 보기
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
