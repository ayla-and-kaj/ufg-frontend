import View from "@/ui/components/view";
import Input from "@/ui/components/input";
import Card from "@/ui/components/card";
import { VehicleKey } from "@/models/vehicle";

export default function SessionView() {
    return (
        <View title="Sessions" subtitle="An overview of all available sessions">
            <section className="grid sm:grid-cols-4 gap-2">
                {Object.values(VehicleKey).map((key: VehicleKey) => {
                    return (
                        <Card
                            title={key}
                            image={key}
                            selected={model === key}
                            select={() => setModel(key)}
                        />
                    );
                })}
            </section>

            <fieldset className="grid grid-cols-[80%_20%] gap-2">
                <Input
                    value={username}
                    onChange={setUsername}
                    placeholder="Username"
                />

                <button className="bg-neutral-400 text-neutral-100 hover:bg-neutral-500 cursor-pointer transition-colors duration-75 rounded-md uppercase">
                    Play
                </button>
            </fieldset>
        </View>
    );
}
