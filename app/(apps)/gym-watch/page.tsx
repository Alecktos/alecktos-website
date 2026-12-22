import type {JSX} from "react";
import {ContactSection} from "@/app/(apps)/components/ContactSection";

export default function GymWatchPage(): JSX.Element {
	return (
		<>
			<p>
				Gym Watch is an easy to use basic workout tracker for Apple Watch.
				It helps track muscle groups, saving your workout sessions to Apple Health.
			</p>
			<ContactSection/>
		</>
	);
}
