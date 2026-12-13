
USE job_portal;

-- ==========================================
-- 1. USERS
-- 25 USERS
-- ==========================================

INSERT INTO users
(id, name, email, password_hash, role, phone, headline, experience_years)
VALUES
-- Admins
(1, 'Rahul Sharma', 'rahul.admin@gmail.com', 'hash_admin_001', 'ADMIN', '9876500001', 'Platform Administrator', 8),
(2, 'Priya Mehta', 'priya.admin@gmail.com', 'hash_admin_002', 'ADMIN', '9876500002', 'System Administrator', 6),

-- Recruiters
(3, 'Amit Verma', 'amit@google-demo.com', 'hash_rec_003', 'RECRUITER', '9876500003', 'Senior Technical Recruiter', 7),
(4, 'Sneha Kapoor', 'sneha@microsoft-demo.com', 'hash_rec_004', 'RECRUITER', '9876500004', 'Talent Acquisition Manager', 9),
(5, 'Karan Patel', 'karan@amazon-demo.com', 'hash_rec_005', 'RECRUITER', '9876500005', 'HR Business Partner', 6),
(6, 'Neha Reddy', 'neha@flipkart-demo.com', 'hash_rec_006', 'RECRUITER', '9876500006', 'Recruitment Specialist', 5),
(7, 'Vikram Singh', 'vikram@razorpay-demo.com', 'hash_rec_007', 'RECRUITER', '9876500007', 'Technical Recruiter', 4),
(8, 'Ananya Iyer', 'ananya@swiggy-demo.com', 'hash_rec_008', 'RECRUITER', '9876500008', 'Senior HR Executive', 6),
(9, 'Rohit Jain', 'rohit@zomato-demo.com', 'hash_rec_009', 'RECRUITER', '9876500009', 'Talent Acquisition Lead', 8),
(10, 'Pooja Nair', 'pooja@infosys-demo.com', 'hash_rec_010', 'RECRUITER', '9876500010', 'Recruitment Manager', 10),

-- Job Seekers
(11, 'Arjun Malhotra', 'arjun@gmail.com', 'hash_user_011', 'JOB_SEEKER', '9876510011', 'Backend Developer | Java | Spring Boot', 3),
(12, 'Kavya Sharma', 'kavya@gmail.com', 'hash_user_012', 'JOB_SEEKER', '9876510012', 'Frontend Developer | React | JavaScript', 2),
(13, 'Aditya Rao', 'aditya@gmail.com', 'hash_user_013', 'JOB_SEEKER', '9876510013', 'Full Stack Developer | MERN', 4),
(14, 'Ishita Gupta', 'ishita@gmail.com', 'hash_user_014', 'JOB_SEEKER', '9876510014', 'Data Analyst | SQL | Python', 1),
(15, 'Siddharth Das', 'siddharth@gmail.com', 'hash_user_015', 'JOB_SEEKER', '9876510015', 'DevOps Engineer | AWS | Docker', 5),
(16, 'Meera Krishnan', 'meera@gmail.com', 'hash_user_016', 'JOB_SEEKER', '9876510016', 'UI/UX Designer | Figma', 3),
(17, 'Rohan Desai', 'rohan@gmail.com', 'hash_user_017', 'JOB_SEEKER', '9876510017', 'Java Developer | Microservices', 6),
(18, 'Diya Shah', 'diya@gmail.com', 'hash_user_018', 'JOB_SEEKER', '9876510018', 'Python Developer | Django', 2),
(19, 'Manish Kumar', 'manish@gmail.com', 'hash_user_019', 'JOB_SEEKER', '9876510019', 'Software Engineer | Node.js', 4),
(20, 'Simran Kaur', 'simran@gmail.com', 'hash_user_020', 'JOB_SEEKER', '9876510020', 'Business Analyst | Excel | SQL', 2),
(21, 'Nikhil Bansal', 'nikhil@gmail.com', 'hash_user_021', 'JOB_SEEKER', '9876510021', 'Android Developer | Kotlin', 3),
(22, 'Aarav Joshi', 'aarav@gmail.com', 'hash_user_022', 'JOB_SEEKER', '9876510022', 'Machine Learning Engineer', 5),
(23, 'Tanya Bose', 'tanya@gmail.com', 'hash_user_023', 'JOB_SEEKER', '9876510023', 'HR Executive | Talent Acquisition', 1),
(24, 'Varun Menon', 'varun@gmail.com', 'hash_user_024', 'JOB_SEEKER', '9876510024', 'Cloud Engineer | AWS | Kubernetes', 4),
(25, 'Anjali Verma', 'anjali@gmail.com', 'hash_user_025', 'JOB_SEEKER', '9876510025', 'Software Engineering Intern', 0);


-- ==========================================
-- 2. COMPANIES
-- 8 COMPANIES
-- ==========================================

INSERT INTO companies
(id, name, description, website, recuriter_id)
VALUES
(1, 'Google Demo', 'A technology company focused on search, cloud computing, artificial intelligence and digital products.', 'https://google.com', 3),
(2, 'Microsoft Demo', 'A global software and cloud computing company building enterprise and consumer technology.', 'https://microsoft.com', 4),
(3, 'Amazon Demo', 'An e-commerce and cloud computing organization operating large-scale technology platforms.', 'https://amazon.com', 5),
(4, 'Flipkart Demo', 'An Indian e-commerce company building scalable shopping and logistics platforms.', 'https://flipkart.com', 6),
(5, 'Razorpay Demo', 'A fintech company providing digital payment and financial infrastructure solutions.', 'https://razorpay.com', 7),
(6, 'Swiggy Demo', 'A technology platform focused on food delivery and quick commerce.', 'https://swiggy.com', 8),
(7, 'Zomato Demo', 'A food discovery and delivery platform.', 'https://zomato.com', 9),
(8, 'Infosys Demo', 'An IT consulting and technology services company.', 'https://infosys.com', 10);


-- ==========================================
-- 3. JOBS
-- 20 JOBS
-- ==========================================

INSERT INTO jobs
(id, company_id, title, description, employment_type, location,
 salary_min, salary_max, experience_min, experience_max, status)
VALUES

(1, 1, 'Senior Backend Engineer',
 'Build scalable backend services using Java, Spring Boot and distributed systems.',
 'FULL_TIME', 'Bangalore', 1800000, 3000000, 4, 8, 'OPEN'),

(2, 1, 'Frontend Developer',
 'Develop responsive web applications using React, JavaScript and modern frontend tools.',
 'FULL_TIME', 'Bangalore', 800000, 1500000, 2, 5, 'OPEN'),

(3, 1, 'Machine Learning Engineer',
 'Develop and deploy machine learning models for large-scale production systems.',
 'FULL_TIME', 'Hyderabad', 2000000, 3500000, 3, 7, 'OPEN'),

(4, 2, 'Software Development Engineer',
 'Design and develop enterprise applications using C#, .NET and Azure.',
 'FULL_TIME', 'Hyderabad', 1500000, 2500000, 3, 6, 'OPEN'),

(5, 2, 'Cloud Solutions Architect',
 'Design cloud-native solutions and enterprise architecture using Azure.',
 'FULL_TIME', 'Bangalore', 2500000, 4000000, 6, 12, 'OPEN'),

(6, 2, 'Product Design Intern',
 'Assist the product design team with wireframes, prototypes and usability research.',
 'INTERNSHIP', 'Bangalore', 150000, 300000, 0, 1, 'OPEN'),

(7, 3, 'Software Development Engineer II',
 'Build scalable distributed services and backend systems using Java and AWS.',
 'FULL_TIME', 'Bangalore', 2000000, 3500000, 3, 7, 'OPEN'),

(8, 3, 'DevOps Engineer',
 'Manage CI/CD pipelines, cloud infrastructure, monitoring and deployment automation.',
 'FULL_TIME', 'Hyderabad', 1200000, 2200000, 3, 6, 'OPEN'),

(9, 3, 'Data Analyst',
 'Analyze business data and build dashboards using SQL, Python and visualization tools.',
 'FULL_TIME', 'Chennai', 600000, 1000000, 1, 3, 'CLOSED'),

(10, 4, 'Full Stack Developer',
 'Develop scalable applications using Node.js, React and MySQL.',
 'FULL_TIME', 'Bangalore', 1200000, 2200000, 3, 6, 'OPEN'),

(11, 4, 'Android Developer',
 'Build Android applications using Kotlin and modern Android development practices.',
 'FULL_TIME', 'Bangalore', 1000000, 1800000, 2, 5, 'OPEN'),

(12, 4, 'Business Analyst',
 'Analyze business requirements, prepare reports and work with product teams.',
 'CONTRACT', 'Mumbai', 700000, 1200000, 1, 4, 'OPEN'),

(13, 5, 'Backend Engineer',
 'Build payment APIs, financial services and transaction processing systems.',
 'FULL_TIME', 'Bangalore', 1600000, 2800000, 3, 7, 'OPEN'),

(14, 5, 'Frontend Engineer',
 'Build intuitive payment dashboards using React and TypeScript.',
 'FULL_TIME', 'Mumbai', 1000000, 1800000, 2, 5, 'CLOSED'),

(15, 6, 'Python Developer',
 'Develop backend services using Python, Django and PostgreSQL.',
 'FULL_TIME', 'Bangalore', 900000, 1600000, 2, 5, 'OPEN'),

(16, 6, 'UI UX Designer',
 'Design user experiences for food delivery and quick commerce applications.',
 'PART_TIME', 'Bangalore', 400000, 700000, 1, 3, 'OPEN'),

(17, 7, 'Software Engineer',
 'Develop scalable backend systems for food delivery and discovery platforms.',
 'FULL_TIME', 'Gurgaon', 1400000, 2400000, 3, 6, 'OPEN'),

(18, 7, 'Data Scientist',
 'Build predictive models and perform advanced data analysis using Python.',
 'FULL_TIME', 'Gurgaon', 1800000, 3000000, 4, 8, 'CLOSED'),

(19, 8, 'Java Developer',
 'Develop enterprise applications using Java, Spring Boot and relational databases.',
 'FULL_TIME', 'Pune', 700000, 1400000, 1, 4, 'OPEN'),

(20, 8, 'Software Engineering Intern',
 'Work with engineering teams on application development and testing.',
 'INTERNSHIP', 'Mysore', 120000, 200000, 0, 1, 'OPEN');


-- ==========================================
-- 4. APPLICATIONS
-- 40 APPLICATIONS
-- ==========================================

INSERT INTO applications
(id, applicant_id, job_id, cover_letter, status)
VALUES

(1, 11, 1, 'I have three years of backend development experience with Java and Spring Boot.', 'APPLIED'),
(2, 13, 1, 'I have worked on scalable backend applications and distributed systems.', 'SHORTLISTED'),
(3, 17, 1, 'My experience in Java and microservices makes me a strong candidate.', 'REJECTED'),
(4, 19, 1, 'I have four years of experience building Node.js backend services.', 'APPLIED'),

(5, 12, 2, 'I have professional experience developing React applications.', 'SHORTLISTED'),
(6, 13, 2, 'I have worked on multiple full stack applications using React.', 'APPLIED'),
(7, 16, 2, 'I have frontend development experience and a strong interest in UI engineering.', 'REJECTED'),

(8, 22, 3, 'I have five years of experience working with machine learning models.', 'SHORTLISTED'),
(9, 18, 3, 'I have worked with Python and machine learning frameworks.', 'APPLIED'),

(10, 11, 4, 'I have strong Java programming skills and backend development experience.', 'APPLIED'),
(11, 17, 4, 'I have six years of experience in Java and enterprise application development.', 'SHORTLISTED'),

(12, 24, 5, 'I have experience designing and managing AWS cloud infrastructure.', 'APPLIED'),
(13, 15, 5, 'I have five years of experience with Docker, AWS and CI/CD.', 'SHORTLISTED'),

(14, 16, 6, 'I would love to contribute my UI and UX design skills as an intern.', 'APPLIED'),
(15, 25, 6, 'I am looking for an opportunity to learn product design.', 'APPLIED'),

(16, 11, 7, 'I have experience designing distributed backend services.', 'SHORTLISTED'),
(17, 13, 7, 'I have four years of experience building scalable applications.', 'APPLIED'),
(18, 17, 7, 'I have strong experience in Java, Spring Boot and microservices.', 'SHORTLISTED'),
(19, 19, 7, 'I have developed backend services using Node.js and databases.', 'REJECTED'),

(20, 15, 8, 'I have experience managing deployments and cloud infrastructure.', 'APPLIED'),
(21, 24, 8, 'I have worked with Kubernetes, AWS and infrastructure automation.', 'SHORTLISTED'),

(22, 14, 9, 'I have experience with SQL, Python and data analytics.', 'REJECTED'),
(23, 20, 9, 'I have worked on business reporting and SQL-based analysis.', 'APPLIED'),

(24, 13, 10, 'I have full stack development experience with React and Node.js.', 'SHORTLISTED'),
(25, 19, 10, 'I have four years of experience building Node.js applications.', 'APPLIED'),
(26, 12, 10, 'I have strong React and JavaScript skills.', 'REJECTED'),

(27, 21, 11, 'I have three years of experience building Android applications using Kotlin.', 'SHORTLISTED'),
(28, 11, 11, 'I have experience developing backend integrations for mobile applications.', 'REJECTED'),

(29, 20, 12, 'I have worked on business analysis and SQL reporting projects.', 'APPLIED'),
(30, 14, 12, 'I have experience analyzing data and preparing business reports.', 'SHORTLISTED'),

(31, 11, 13, 'I have experience developing backend APIs and payment integrations.', 'SHORTLISTED'),
(32, 19, 13, 'I have four years of experience building backend services.', 'APPLIED'),
(33, 17, 13, 'I have experience with Java, databases and distributed systems.', 'REJECTED'),

(34, 12, 14, 'I have experience building modern frontend applications.', 'REJECTED'),
(35, 16, 14, 'I have a strong understanding of frontend design and user experience.', 'APPLIED'),

(36, 18, 15, 'I have two years of experience with Python and Django.', 'SHORTLISTED'),
(37, 22, 15, 'I have strong Python programming and analytical skills.', 'APPLIED'),

(38, 16, 16, 'I have experience designing user-friendly interfaces using Figma.', 'APPLIED'),

(39, 22, 18, 'I have five years of experience in machine learning and data science.', 'REJECTED'),

(40, 25, 20, 'I am eager to start my software engineering career through this internship.', 'APPLIED');