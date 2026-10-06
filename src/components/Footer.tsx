const Footer = () => {
    return (
        <footer className="bg-[#0d0d0d] px-6 py-8 text-gray-500 lg:px-10">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">

                <a
                    href="#home"
                    className="transition hover:text-white sm:ml-auto"
                >
                    Back to top ↑
                </a>
            </div>
        </footer>
    );
};

export default Footer;