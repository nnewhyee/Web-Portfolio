import profileImage from "../../assets/얼굴 사진.png";

function Home() {
    return (
        <section className="section hero-section" id="home">
            <div className="section-inner hero-grid">
                <div className="hero-image">
                    <img src={profileImage} alt="김유진 프로필 사진" />
                </div>

                <div className="hero-copy">
                    <p className="eyebrow">I'm Yujin Kim</p>
                    <h1>안녕하세요👋<br />김유진 입니다.</h1>
                    <p className="lead" style={{ whiteSpace: 'pre-line' }}>
                        <strong>#반짝이는 아이디어<br />
                        #가슴 뛰는 비전<br />
                        #지속적으로 성장할 수 있는 환경</strong><br /><br />
                        <strong>을 꿈꿉니다.</strong> 🚀
                    </p>
                    <div className="hero-actions">
                        <a className="button primary" href="#projects">
                            주요성과 보기
                        </a>
                        <a className="button secondary" href="#experience">
                            활동 보기
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Home;
