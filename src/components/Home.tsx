
const Home = () => {
    return (
        <section
            id="home"
            className="min-h-screen bg-[#0d0d0d] px-6 pt-32 pb-16 text-white lg:px-10"
        >
            <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-14 lg:grid-cols-2">

                {/* Left Side */}
                <div>
                    <p className="mb-5 text-sm font-bold uppercase tracking-[0.35em] text-green-700">
                        Computer Science Student
                    </p>

                    <h1 className="text-6xl font-black leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl">
                        Hi, I'm
                        <br />
                        <span className="text-green-500">Trisha.</span>
                    </h1>

                    <p className="mt-8 max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
                        I'm a second year college student who has an interest in
                        making websites, learning how things work, and turning
                        random ideas into actual projects.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-5">
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-4 bg-green-700 px-6 py-4 text-sm font-bold text-black transition hover:bg-green-400"
                        >
                            See my work
                            <span className="text-lg">→</span>
                        </a>

                        <a
                            href="#about"
                            className="text-sm text-gray-400 underline-offset-4 transition hover:text-white hover:underline"
                        >
                            Sneak peek of myself
                        </a>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex justify-center lg:justify-end">
                    <div className="w-full max-w-md">

                        <div className="overflow-hidden rounded-sm border border-white/10 bg-[#151515] p-2">
                            <img
                                src={`${import.meta.env.BASE_URL}trisha.jpg`}
                                alt="Trisha Delantar"
                                className="h-[420px] w-full object-cover sm:h-[500px]"
                            />
                        </div>

                        <div className="mt-4 flex justify-between text-xs text-gray-500">
                            <span>Trisha Delantar</span>
                            <span>BSCS 2A</span>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Home;
