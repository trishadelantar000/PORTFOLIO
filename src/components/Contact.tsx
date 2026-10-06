const Contact = () => {
    return (
        <section
            id="contact"
            className="bg-[#0d0d0d] px-6 py-24 text-white lg:px-10"
        >
            <div className="mx-auto max-w-7xl">

                <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-green-700">
                    Get in touch
                </p>

                <h2 className="max-w-3xl text-5xl font-black leading-tight sm:text-6xl">
                    You have a lot of money?
                    <br />
                    <span className="text-green-500">Let's talk.</span>
                </h2>

                <p className="mt-7 max-w-xl leading-7 text-gray-400">
                    Trip mo lang? May pera ka?
                </p>

                <a
                    href="mailto:trishadelantar6@gmail.com"
                    className="mt-8 inline-block bg-green-700 px-6 py-4 text-sm font-bold text-black transition hover:bg-green-400"
                >
                    Send me an email →
                </a>

            </div>
        </section>
    );
};

export default Contact;