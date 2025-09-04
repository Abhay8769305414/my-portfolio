import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Position In Company</h4>
                <h5>Ethnus</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Designed and deployed scalable Online Boutique Platform on AWS, improving content delivery speed by 40% using
CloudFront
 Ensured 99.9% uptime using EC2, RDS, and S3, managing 10,000+ product images
 Enhanced security by 25% through API key integrations, reducing data breaches
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Position In Company</h4>
                <h5>Ethnus</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed Project Management Tool using MERN stack, improving task update speed by 45%
 Reduced manual workload by 60% through real-time data sync and automated notifications
 Boosted user engagement by 35% with React.js interface
            </p>
          </div>
          {/* <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Position In Company</h4>
                <h5>Company Name</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim
              labore sit non ipsum temporibus quidem, deserunt eaque officiis
              mollitia ratione suscipit repellat.
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Career;
