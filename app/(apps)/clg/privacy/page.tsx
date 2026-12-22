import type {JSX} from "react";

export default function ClgPrivacyPage(): JSX.Element {
	return (
		<section>
			<h2 className="mb-2 text-2xl font-serif text-sage-darker">Advertising</h2>
			<p>
				This app is ad-supported and may show ads from third-party ad networks. These ads may collect
				information about your device and your use of the app to provide personalized advertising. We do not
				share your personal information with advertisers.
			</p>
		</section>
	);
}
