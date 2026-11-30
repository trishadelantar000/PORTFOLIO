
const skills = [
    {
        name: "HTML",
        logo: "logos/html.png",
    },
    {
        name: "CSS",
        logo: "logos/css.png",
    },
    {
        name: "JavaScript",
        logo: "logos/javascript.png",
    },
    {
        name: "TypeScript",
        logo: "logos/typescript.png",
    },
    {
        name: "React",
        logo: "logos/react.png",
    },
    {
        name: "Tailwind CSS",
        logo: "logos/tailwind.png",
    },
    {
        name: "Java",
        logo: "logos/java.png",
    },
    {
        name: "C++",
        logo: "logos/cpp.png",
    },
];

const Skills = () => {
    return (
        <section
            id="skills"
            className="bg-[#111111] px-6 py-24 text-white lg:px-10"
        >
            <div className="mx-auto max-w-7xl">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-green-700">
                    What I'm learning
                </p>

                <h2 className="mb-12 text-4xl font-black sm:text-5xl">
                    TechStack
                </h2>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {skills.map((skill) => (
                        <div
                            key={skill.name}
                            className="flex items-center gap-4 rounded-sm bg-[#181818] p-5 transition duration-300 hover:-translate-y-1 hover:bg-[#202020]"
                        >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-2">
                                <img
                                    src={`${import.meta.env.BASE_URL}${skill.logo}`}
                                    alt={`${skill.name} logo`}
                                    className="h-full w-full object-contain"
                                />
                            </div>

                            <span className="font-semibold text-gray-200">
                                {skill.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
