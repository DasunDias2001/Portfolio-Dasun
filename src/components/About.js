import React from 'react';
import myImage from "../assets/images/Profile Photo1.jpeg";

function About() {
    return (
        <div className="container mx-auto p-8">
            {/* Header Section (Styled like Skills & Expertise) */}
            <div className="text-center mb-12">
                <h2 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-700 to-pink-600 mb-4">
                    About Me
                </h2>
                <p className="text-gray-600 text-lg">
                    A glimpse into my journey and expertise
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto mt-4"></div>
            </div>

            <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
                {/* Profile Image with Geometric Shapes */}
                <div className="relative flex-shrink-0">
                    {/* Background geometric shapes */}
                    <div className="absolute -top-8 -left-8 w-32 h-32 bg-red-400 rounded-full opacity-80"></div>
                    <div className="absolute -top-4 -right-8 w-24 h-24 bg-cyan-400 rounded-lg opacity-80 transform rotate-45"></div>
                    <div
                        className="absolute -bottom-8 -left-4 w-28 h-28 bg-green-400 opacity-80 transform rotate-12"
                        style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
                    ></div>
                    <div className="absolute -bottom-4 -right-6 w-20 h-20 bg-yellow-400 rounded-full opacity-80"></div>

                    {/* Profile Image */}
                    <div className="relative z-10 w-64 h-64 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                        <img
                            src={myImage}
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* About Text */}
                <div className="flex-1 max-w-2xl">
                    <div className="space-y-6 text-gray-700 leading-relaxed">
                        <p className="text-lg">
                            As a dedicated fourth-year Information Technology student at SLIIT, I am passionate about leveraging cutting-edge
                            technologies to create innovative solutions that make a real difference. My academic journey has equipped me with a
                            robust foundation in software engineering, specializing in both Java Spring Boot and MERN stack development.
                        </p>

                        <p className="text-lg">
                            In the Java ecosystem, I have extensive experience with Spring Boot, Spring Security, and Spring Data JPA. I excel in
                            developing enterprise-level applications using Spring Framework's core features including Dependency Injection,
                            AOP, and Transaction Management. My expertise extends to implementing RESTful APIs with OAuth2
                            authentication, JPA/Hibernate for database operations, and integration with various databases including MySQL and
                            MongoDB.
                        </p>

                        <p className="text-lg">
                            Throughout my academic career and internships, I've successfully delivered multiple projects that demonstrate my
                            ability to transform complex requirements into elegant, user-centric solutions using both Spring Boot and MERN
                            stack technologies. I'm particularly skilled in microservices architecture, API development, and implementing robust
                            security measures.
                        </p>

                        <p className="text-lg">
                            Beyond technical skills, I’m deeply passionate about activities that challenge both my mind and character. I love diving into books and research on topics like technology, meditation, and psychology areas that fuel my curiosity and inspire me to think outside the box. Strategic games like chess sharpen my problem-solving skills, while swimming keeps me grounded and energized. I also enjoy exploring rich, complex storytelling through TV series like Game of Thrones and Westworld, which spark my creativity and appreciation for intricate narratives.
At my core, I value confidence, adaptability, integrity, and collaboration principles that shape how I work, learn, and grow in both my personal and professional journey.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;