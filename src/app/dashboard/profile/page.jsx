import Image from "next/image";


const ProfileSection = () => {
    return (
        <section className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
            <div className="relative overflow-hidden rounded-3xl bg-neutral text-neutral-content p-8 md:p-12 shadow-2xl">
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="avatar">
                        <div className="w-32 md:w-40 rounded-2xl ring ring-primary ring-offset-base-100 ring-offset-2">
                           <Image src={"https://i.pinimg.com/736x/1d/e5/29/1de52947cf871b610fb4276053dd137f.jpg"} height={"500"} width={"500"} alt="profile image"/>
                        </div>
                    </div>
                    <div className="text-center md:text-left space-y-3">
                        <div className="badge badge-primary font-bold uppercase tracking-wider px-4 py-3">Available for Hire</div>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight">Tariqul Islam</h1>
                        <p className="text-lg md:text-xl font-medium opacity-80">Junior Full-Stack Web Developer <span className="text-primary mx-2">|</span> Social Work Student</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
                            <button className="btn btn-primary btn-sm rounded-lg">Download CV</button>
                            <button className="btn btn-outline btn-sm btn-secondary rounded-lg">Contact Me</button>
                        </div>
                    </div>
                </div>
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 p-8 rounded-3xl bg-base-100 border border-base-300 shadow-sm">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><span className="text-primary">01.</span> About Me</h3>
                    <p className="text-base-content/70 leading-relaxed">
                        I am a passionate MERN Stack Developer currently balancing my technical journey with an honors degree in Social Work.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        {['JavaScript', 'React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'].map(skill => (
                            <span key={skill} className="px-3 py-1 bg-base-200 rounded-full text-xs font-semibold border border-base-300">{skill}</span>
                        ))}
                    </div>
                </div>

                <div className="p-8 rounded-3xl bg-primary text-primary-content shadow-lg flex flex-col justify-between">
                    <h3 className="text-xl font-bold">Quick Links</h3>
                    <ul className="space-y-4 mt-6">
                        <li className="flex justify-between border-b border-primary-content/20 pb-2"><span className="opacity-70">Location</span><span className="font-semibold">Bangladesh</span></li>
                        <li className="flex justify-between border-b border-primary-content/20 pb-2"><span className="opacity-70">Education</span><span className="font-semibold text-right text-xs">Social Work (Hon)</span></li>
                        <li className="flex justify-between"><span className="opacity-70">Experience</span><span className="font-semibold">Junior Level</span></li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default ProfileSection;