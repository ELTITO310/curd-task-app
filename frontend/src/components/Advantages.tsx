
interface AdvantageProps {
    title: string;
    description: string;
    icon: React.ReactNode;
}

export const Advantage = ({ title, description, icon }: AdvantageProps) => {
    return (
        <div className="flex flex-col justify-center items-center">
            <span className="text-7xl">{icon}</span>
            <h3 className="text-2xl font-henny-penny font-black mt-8">{title}</h3>
            <p className="text-lg font-happy-monkey font-light w-64 text-center">{description}</p>
        </div>
    )
}

const Advantages = () => {
  return (
    <section className="bg-orange-50 w-full">
        <div className="container mx-auto flex flex-col justify-center items-center gap-10 p-10">
            <h2 className="text-4xl font-henny-penny font-black">Advantages</h2>
            <div className="flex gap-5 justify-around items-center w-full">
                <Advantage title="Free" description="Free for all users" icon="⚡" />
                <Advantage title="Fast" description="Fast and easy to use" icon="🎯" />
                <Advantage title="Sync" description="Sync your tasks across devices" icon="🚀" />
            </div>
        </div>
    </section>
  )
}

export default Advantages