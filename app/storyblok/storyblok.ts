import {createApiClient} from "@storyblok/api-client";
import {defineStoryblokBlocks} from "@storyblok/react";
import ExternalLinkBlok from "@/app/storyblok/ExternalLinkBlok";
import HomeBlok from "@/app/storyblok/HomeBlok";
import ProjectBlok from "@/app/storyblok/ProjectBlok";

const apiClient = createApiClient({
	accessToken: process.env.STORYBLOK_ACCESS_TOKEN ?? "",
	region: "eu",
});

export const {StoryblokBlock} = defineStoryblokBlocks(() => ({
	components: {
		home: HomeBlok,
		project: ProjectBlok,
		external_link: ExternalLinkBlok,
	},
}));

const contentVersion = process.env.VERCEL_ENV === "production" ? "published" : "draft";

export async function fetchHomeStory() {
	const {data, error} = await apiClient.stories.get("home", {
		query: {version: contentVersion},
	});

	if (error) {
		throw error;
	}

	if (!data) {
		throw new Error("Storyblok returned no home story.");
	}

	return data.story;
}
