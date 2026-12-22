import type {JSX} from "react";
import {ClgDescription} from "@/app/(apps)/clg/ClgDescription";
import {ContactSection} from "@/app/(apps)/components/ContactSection";

export default function ClgPage(): JSX.Element {
	return (
		<>
			<ClgDescription/>
			<ContactSection/>
		</>
	);
}
