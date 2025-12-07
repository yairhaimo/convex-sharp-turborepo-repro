import { useAction } from 'convex/react';

import { api } from '@repo/backend';

function App() {
	const handleImage = useAction(api.image.handleImage);

	return (
		<div className="min-h-screen bg-background flex items-center justify-center">
			<div className="text-center">
				<h1 className="text-3xl font-bold text-foreground mb-4">Convex + Vite + React</h1>
				<button onClick={() => handleImage().then(console.log)}>handle image</button>
			</div>
		</div>
	);
}

export default App;
