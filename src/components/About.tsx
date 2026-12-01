const About = () => {
    return (
        <section
            id="about"
            className="bg-[#111111] px-6 py-24 text-white lg:px-10"
        >
            <div className="mx-auto max-w-7xl">

                <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-green-700">
                    About me
                </p>

                <div className="grid gap-10 lg:grid-cols-2">

                    <h2 className="text-4xl font-black leading-tight sm:text-5xl">
                        A student who likes
                        <span className="text-green-500"> trying.</span>
                    </h2>

                    <div className="space-y-5 text-gray-400 leading-7">
                        <p>
                            I am currently studying Computer Science and learning
                            different areas of programming and web development. I am a student at Catanduanes State University.
                        </p>

                        <p>
                            I enjoy starting with simple ideas and slowly turning
                            them into something I can actually use and share.
                        </p>

                        <p>
                            I'm still learning, experimenting, and improving one
                            project at a time.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;