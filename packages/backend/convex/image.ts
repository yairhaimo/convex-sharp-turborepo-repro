'use node';

import { action } from './_generated/server';

export const handleImage = action({
	args: {},
	handler: async () => {
		console.log(`handleImage!`);
		const sharp = await import('sharp');
		const imageUrl =
			'https://t3.ftcdn.net/jpg/06/01/31/94/360_F_601319427_SqqtcHc5R6u33hFbhBOhc7xiKpzw36Tv.jpg';

		try {
			const response = await fetch(imageUrl);
			console.log(`fetched image`);
			if (!response.ok) {
				return { success: false, error: 'Failed to download image' };
			}

			const imageBuffer = Buffer.from(await response.arrayBuffer());
			console.log(`transformed to buffer`);
			const webpBuffer = await sharp.default(imageBuffer).webp().toBuffer();
			console.log(`transformed to webp`);

			return { success: true, size: webpBuffer.length };
		} catch (error) {
			return {
				success: false,
				error: error instanceof Error ? error.message : 'Unknown error',
			};
		}
	},
});
