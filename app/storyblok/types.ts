import type {StoryblokBlockData} from "@storyblok/react";

export interface HomeBlokData extends StoryblokBlockData {
	_uid: string;
	projects: ProjectBlokData[];
}

export interface ProjectBlokData extends StoryblokBlockData {
	_uid: string;
	title: string;
	year: string;
	description: string;
	href?: string;
	active?: boolean;
	external_links?: ExternalLinkBlokData[];
}

export interface ExternalLinkBlokData extends StoryblokBlockData {
	_uid: string;
	url: string;
	display_name?: string;
}
