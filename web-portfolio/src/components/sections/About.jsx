const currentItems = [
    {
        label: "University",
        valueKor: "인하대학교",
        valueEng: "Inha University",
    },
    {
        label: "Major",
        valueKor: "컴퓨터공학 전공 (22.03~) (재학)",
        valueEng: "Computer Science Engineering",
    },
    {
        label: "Biz",
        valueKor: "Lane Dear Diary 스마트스토어 (휴업)",
        valueEng: "Smartstore",
        link: "https://smartstore.naver.com/lanedear/products/12608236919?nl-query=lane+dear+%EB%8B%A4%EC%9D%B4%EC%96%B4%EB%A6%AC&nl-ts-pid=jR4umsqps2wssOfE%2FvN-452722&NaPm=ct%3Dmj9bbwco%7Cci%3D27b5214b07b776e188e2e68f4373adf208b5ddfb%7Ctr%3Dsls%7Csn%3D12401235%7Chk%3D26e2c038557f7292432c55213e6542231e7a301d",
    },
];

const stats = [
    { number: "9+", label: "Notion Lectures & Consulting" },
    { number: "716만", label: "Tumblbug Crowdfunding" },
    { number: "2240만", label: "Total Project Funding" },
    { number: "19%", label: "Beta Tester CVR" },
    { number: "80+", label: "Event Scale (Connect)" },
    { number: "3/20", label: "Excellent Supporter" },
];

function About() {
    return (
        <section className="section" id="about">
            <div className="section-inner">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">About</p>
                        <h2>인적사항</h2>
                    </div>
                </div>

                <div className="info-grid">
                    <article className="content-card">
                        <p className="eyebrow">Current</p>
                        <div className="profile-list">
                            {currentItems.map((item) => (
                                <div className="profile-row" key={item.label}>
                                    <span className="profile-label">{item.label}</span>
                                    <div className="profile-value">
                                        <strong>{item.valueKor}</strong>
                                        {item.link ? (
                                            <a href={item.link} target="_blank" rel="noreferrer" className="value-link">
                                                {item.valueEng}
                                            </a>
                                        ) : (
                                            <span>{item.valueEng}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </article>

                    <article className="content-card">
                        <p className="eyebrow">Snapshot</p>
                        <div className="stats-grid">
                            {stats.map((item) => (
                                <div className="stat-card" key={item.label}>
                                    <strong>{item.number}</strong>
                                    <p>{item.label}</p>
                                </div>
                            ))}
                        </div>
                        <div className="strength-list">
                            <div className="strength-item">
                                <span>+</span>
                                <p><strong>공인된 생산성 전문가:</strong> Notion Campus Leader 2기로 활동하며 다수의 강연과 컨설팅을 통해 협업 시스템 구축을 도왔습니다.</p>
                            </div>
                            <div className="strength-item">
                                <span>+</span>
                                <p><strong>실전 사업화 역량:</strong> 아이디어에 그치지 않고 텀블벅 펀딩 716만원 달성 및 총 2240만원 규모의 프로젝트 리딩 경험이 있습니다.</p>
                            </div>
                            <div className="strength-item">
                                <span>+</span>
                                <p><strong>커뮤니티 및 행사 기획:</strong> 무자본으로 80명 규모의 연합 아이디어톤을 기획·운영하며 리더십과 실행력을 증명했습니다.</p>
                            </div>
                            <div className="strength-item">
                                <span>+</span>
                                <p><strong>기술과 비즈니스의 가교:</strong> 컴퓨터공학 지식을 바탕으로 기획과 개발의 언어를 모두 이해하며 효율적인 협업을 지향합니다.</p>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}

export default About;
