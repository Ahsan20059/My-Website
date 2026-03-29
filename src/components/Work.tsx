import "./styles/Work.css";
import WorkImage from "./WorkImage";

const projects = [
  {
    title: "Edify",
    category: "Student-centered learning experience",
    tools:
      "The Edify Project is a transformative educational initiative designed to modernize the learning experience by shifting the focus from traditional rote memorization to a more holistic, student-centered approach. By integrating cutting-edge technology, smart classrooms, and innovative teaching methodologies, the project aims to foster critical thinking, creativity, and practical problem-solving skills in students. It emphasizes not just academic excellence but also the overall personality development of a child, ensuring they are well-equipped with the digital literacy and life skills.",
    image: "/images/edify.png",
    link: undefined,
  },
  {
    title: "Binz",
    category: "Smart waste management platform",
    tools:
      "Bin-Z is a smart waste management platform that turns responsible behavior into real rewards. Users upload videos of themselves disposing of waste in designated bins, which are verified using an AI model (YOLO-based garbage detection). Once validated, users earn coins that can be redeemed as money, creating a direct incentive for proper waste disposal. The system also includes features like user accounts, leaderboards, location-based waste listings, and duplicate detection to prevent misuse. Overall, Bin-Z combines environmental impact with gamification to encourage cleaner habits in a practical, scalable way.",
    image: "/images/binz.png",
    link: undefined,
  },
];

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-grid">
          {projects.map((project, index) => (
            <div className="work-card" key={project.title}>
              <div className="carousel-content">
                <div className="carousel-info">
                  <div className="carousel-number">
                    <h3>0{index + 1}</h3>
                  </div>
                  <div className="carousel-details">
                    <h4>{project.title}</h4>
                    <p className="carousel-category">{project.category}</p>
                    <div className="carousel-tools">
                      <span className="tools-label">Tools & Features</span>
                      <p>{project.tools}</p>
                    </div>
                  </div>
                </div>
                <div className="carousel-image-wrapper">
                  <WorkImage image={project.image} alt={project.title} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
