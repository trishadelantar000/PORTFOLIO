const projects = [
    {
        title: "This Portfolio",
        description:
            "A personal portfolio website built with React, TypeScript, and Tailwind CSS.",
        type: "Web Development",
    },
    {
        title: "Yours, truly",
        description:
            "A little space for everything left unsaid.",
        type: "Web Development",
    },
    {
        title: "Creeper",
        description:
            "A simple organizer and recording system for small pieces of data.",
        type: "Java",
    },
];

const Projects = () => {
    return (
        <section
            id="projects"
            className="bg-[#0d0d0d] px-6 py-24 text-white lg:px-10"
        >
            <div className="mx-auto max-w-7xl">

                <div className="mb-12">
                    <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-green-700">
                        My work
                    </p>

                    <h2 className="text-4xl font-black sm:text-5xl">
                        Selected Projects
                    </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <article
                            key={project.title}
                            className="rounded-sm bg-[#151515] p-7 transition hover:-translate-y-1"
                        >
                            <p className="mb-8 text-xs font-bold uppercase tracking-widest text-green-500">
                                {project.type}
                            </p>

                            <h3 className="mb-4 text-2xl font-bold">
                                {project.title}
                            </h3>

                            <p className="leading-7 text-gray-400">
                                {project.description}
                            </p>

                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Projects;