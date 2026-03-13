import { useBlockProps } from '@wordpress/block-editor';

export default function save({ attributes } ) {
	const { imageUrl } = attributes;

	return (
		<div {...useBlockProps.save() } >
			{ imageUrl ? (
				<img src={imageUrl} alt="" />
			) : (
				<p>No image selected</p>
			)};
		</div>
	);
}