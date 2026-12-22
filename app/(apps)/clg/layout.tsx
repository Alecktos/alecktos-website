import type {Metadata} from "next";
import type {JSX, ReactNode} from "react";
import {AppPage} from "@/app/(apps)/components/AppPage";

export const metadata: Metadata = {
	title: "Couples Love Game",
	description: "Mystery box challenges for you and your partner.",
	robots: {index: false, follow: false},
};

export default function ClgLayout({children}: Readonly<{ children: ReactNode }>): JSX.Element {
	return (
		<AppPage name="Couples Love Game" icon="/clg-icon.png">
			{children}
		</AppPage>
	);
}
