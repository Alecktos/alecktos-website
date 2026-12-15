"use server";

import type {LivePreviewStory, Story} from "@storyblok/react";
import {StoryblokBlock} from "@/app/storyblok/storyblok";

export async function renderHomeContent(story: LivePreviewStory<Story>) {
	if (process.env.VERCEL_ENV === "production" || story.content?.component !== "home") {
		throw new Error("Live editing is only available for the home story outside production.");
	}

	return <StoryblokBlock block={story.content}/>;
}
