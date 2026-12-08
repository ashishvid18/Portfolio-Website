import { MdArrowOutward } from "react-icons/md";
import "./styles/Work.css";

const Work = () => {
  return (
    <section className="work-section" id="work">
      <div className="work-header">
        <div className="section-label">
          <span>03</span>
          Selected work
        </div>
        <p>
          A few projects that show how I approach AI, ML and software
          problems.
        </p>
      </div>

      <article className="featured-project">
        <div className="featured-copy">
          <div className="project-meta">
            <span>01 / FEATURED</span>
            <span>AI CAREER PLATFORM</span>
          </div>
          <h2>JobPilot AI</h2>
          <h3>AI-powered career assistant & job discovery platform</h3>
          <p>
            A full-stack career platform that combines conversational AI,
            career-profile extraction, resume analysis and tailoring, job
            discovery, job-match insights, saved jobs and application tracking.
            It brings key parts of the job-search workflow into one workspace.
          </p>

          <div className="project-tags">
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>FastAPI</span>
            <span>Gemini</span>
            <span>Supabase</span>
            <span>Render</span>
            <span>Vercel</span>
          </div>

          <div className="project-actions">
            <a
              href="https://jobpilot-ai-ashen.vercel.app/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
            >
              Live demo <MdArrowOutward />
            </a>
            <a
              href="https://github.com/ashishvid18/jobpilot-ai"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
            >
              Source code <MdArrowOutward />
            </a>
          </div>
        </div>

        <div className="veda-preview">
          <div className="preview-browser">
            <div className="preview-topbar">
              <span />
              <span />
              <span />
              <b>JobPilot AI · Career workspace</b>
            </div>
            <div className="preview-body">
              <div className="preview-sidebar">
                <strong>JobPilot</strong>
                <small>Your career copilot</small>
                <div>Dashboard</div>
                <div className="active">Find Jobs</div>
                <div>My Resume</div>
                <div>Applications</div>
              </div>
              <div className="preview-main">
                <small>CAREER WORKSPACE</small>
                <h4>Move your job search forward</h4>
                <div className="preview-score">
                  <div>
                    <strong>AI Career Match</strong>
                    <span>Discover roles aligned with your profile</span>
                  </div>
                  <div className="preview-status">AI powered</div>
                </div>
                <div className="preview-feedback">
                  <span>YOUR CAREER COPILOT</span>
                  <p>
                    Explore relevant opportunities, understand role fit and
                    keep your applications organized in one place.
                  </p>
                </div>
                <div className="preview-rows">
                  <div><span>01</span><b>Job discovery</b><strong>Explore</strong></div>
                  <div><span>02</span><b>Resume insights</b><strong>Improve</strong></div>
                  <div><span>03</span><b>Application tracker</b><strong>Track</strong></div>
                </div>
              </div>
            </div>
          </div>
          <div className="preview-caption">Live full-stack AI application</div>
        </div>
      </article>

      <div className="secondary-projects">
        <article className="secondary-project">
          <div className="secondary-image image-kisan">
            <img src="/images/kisan-mitra.png" alt="Kisan Mitra project" />
          </div>
          <div className="secondary-copy">
            <div className="project-meta"><span>02</span><span>AI / ML</span></div>
            <h3>Kisan Mitra</h3>
            <p>
              AI/ML agriculture solution combining soil and environmental data
              with disease detection and crop recommendation workflows.
            </p>
            <div className="project-tags"><span>Python</span><span>Scikit-learn</span><span>KNN</span><span>Flask</span></div>
            <a href="https://github.com/ashishvid18/KisanMitra" target="_blank" rel="noreferrer" data-cursor="disable">
              View project <MdArrowOutward />
            </a>
          </div>
        </article>

        <article className="secondary-project">
          <div className="secondary-image image-news">
            <img src="/images/news-category.png" alt="News category classification project" />
          </div>
          <div className="secondary-copy">
            <div className="project-meta"><span>03</span><span>NLP / TRANSFORMERS</span></div>
            <h3>News Category Classification</h3>
            <p>
              Transformer-based text classification using DistilBERT and
              Hugging Face for multi-category news prediction.
            </p>
            <div className="project-tags"><span>DistilBERT</span><span>PyTorch</span><span>Hugging Face</span></div>
            <a href="https://github.com/ashishvid18/news-category-classification-transformer" target="_blank" rel="noreferrer" data-cursor="disable">
              View project <MdArrowOutward />
            </a>
          </div>
        </article>

        <article className="secondary-project">
          <div className="secondary-copy">
            <div className="project-meta"><span>04</span><span>AI APPLICATION</span></div>
            <h3>VedaAI</h3>
            <p>
              A multi-stage assessment workflow that extracts questions and
              handwritten answers, maps responses, evaluates submissions and
              generates structured grading feedback.
            </p>
            <div className="project-tags"><span>Next.js</span><span>TypeScript</span><span>Gemini</span><span>Zod</span><span>PDF.js</span></div>
            <a href="https://vedaai-assessment-tau.vercel.app/" target="_blank" rel="noreferrer" data-cursor="disable">
              Live demo <MdArrowOutward />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Work;
