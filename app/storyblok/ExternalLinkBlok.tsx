import type {StoryblokBlockComponentProps} from "@storyblok/react";
import ExternalLinkIcon from "@/app/components/ExternalLinkIcon";
import type {ExternalLinkBlokData} from "@/app/storyblok/types";
import styles from "@/app/page.module.css";

export default function ExternalLinkBlok({block, editable}: Readonly<StoryblokBlockComponentProps<ExternalLinkBlokData>>) {
	return (
		<a
			href={block.url}
			target="_blank"
			rel="noopener noreferrer"
			className={styles.projectLink}
			{...editable}
		>
			{block.display_name || "Go To Project"}
			<ExternalLinkIcon/>
		</a>
	);
}
