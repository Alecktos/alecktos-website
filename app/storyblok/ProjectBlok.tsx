import type {StoryblokBlockComponentProps} from "@storyblok/react";
import Link from "next/link";
import {StoryblokBlock} from "@/app/storyblok/storyblok";
import type {ProjectBlokData} from "@/app/storyblok/types";
import styles from "@/app/page.module.css";

export default function ProjectBlok({block, editable}: Readonly<StoryblokBlockComponentProps<ProjectBlokData>>) {
	return (
		<div className={styles.projectCard} {...editable}>
			<div className={styles.projectHeader}>
				<h3 className={styles.projectTitle}>
					{block.title}
					{block.active && <span className={styles.activeChip}>Active</span>}
				</h3>
				<span className={styles.projectYear}>
					{block.year}
				</span>
			</div>
			<p className={styles.projectDescription}>{block.description}</p>
			<div className={styles.projectLinks}>
				{block.href &&
					<Link href={block.href} className={styles.projectLink}>View Project</Link>}
				{block.external_links?.map((externalLink) => (
					<StoryblokBlock key={externalLink._uid} block={externalLink}/>
				))}
			</div>
		</div>
	);
}
