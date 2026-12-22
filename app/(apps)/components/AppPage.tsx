import Image from "next/image";
import type {JSX, ReactNode} from "react";

interface AppPageProps {
	name: string;
	icon: string;
	children: ReactNode;
}

export function AppPage({name, icon, children}: Readonly<AppPageProps>): JSX.Element {
	return (
		<div className="min-h-screen bg-off-white p-8">
			<main className="max-w-2xl mx-auto py-8 text-center text-sage-dark">
				<Image
					src={icon}
					alt={`${name} app icon`}
					width={100}
					height={100}
					className="mx-auto rounded-3xl"
					priority
				/>
				<h1 className="mt-6 mb-4 text-4xl font-serif text-sage-darker">{name}</h1>
				{children}
			</main>
		</div>
	);
}
