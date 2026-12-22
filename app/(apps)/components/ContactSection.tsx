import type {JSX} from "react";

const contactEmail = "android.ale.developer@gmail.com";

export function ContactSection(): JSX.Element {
	return (
		<section className="mt-8">
			<h2 className="mb-2 text-2xl font-serif text-sage-darker">Contact</h2>
			<p>
				If you have any questions, feedback, or other inquiries, you can contact us at{" "}
				<a href={`mailto:${contactEmail}`} className="underline break-words hover:text-sage-darker">
					{contactEmail}
				</a>.
			</p>
		</section>
	);
}
