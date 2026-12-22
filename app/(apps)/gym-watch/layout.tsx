import type {Metadata} from "next";
import type {JSX, ReactNode} from "react";
import {AppPage} from "@/app/(apps)/components/AppPage";

export const metadata: Metadata = {
	title: "Gym Watch",
	description: "An easy to use basic workout tracker for Apple Watch.",
	robots: {index: false, follow: false},
};

export default function GymWatchLayout({children}: Readonly<{ children: ReactNode }>): JSX.Element {
	return (
		<AppPage name="Gym Watch" icon="/gym-watch-icon.png">
			{children}
		</AppPage>
	);
}
