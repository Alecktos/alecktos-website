import type {StoryblokBlockComponentProps} from "@storyblok/react";
import {StoryblokBlock} from "@/app/storyblok/storyblok";
import type {HomeBlokData} from "@/app/storyblok/types";
import styles from "@/app/page.module.css";

export default function HomeBlok({block, editable}: Readonly<StoryblokBlockComponentProps<HomeBlokData>>) {
	return (
		<div className={styles.projectGrid} {...editable}>
			{block.projects.map((project) => (
				<StoryblokBlock key={project._uid} block={project}/>
			))}
		</div>
	);
}
