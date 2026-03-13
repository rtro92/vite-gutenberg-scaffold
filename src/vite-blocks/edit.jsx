import { useBlockProps, MediaUpload, InspectorControls } from '@wordpress/block-editor';
import { Button, PanelBody } from '@wordpress/components';

export default function Edit( { attributes, setAttributes } ) {
	const { imageUrl } = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title="Select Image">
					<MediaUpload
						render={ ({open}) => (
							<Button onClick={open} variant="secondary">
								{imageUrl ? 'Replace Image' : 'Select Image' }
							</Button>
						)}
						onSelect={ (media) => setAttributes({ imageUrl: media.url })}
						allowedTypes={ ['image']}
					/>
				</PanelBody>
			</InspectorControls>

			<div {...useBlockProps() } >
				{ imageUrl ? (
					<img src={ imageUrl } alt="" />
				) : (
					<p>Select an image in the sidebar</p>
				)}
			</div>
		</>
	);
}