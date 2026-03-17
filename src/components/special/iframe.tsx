interface IframeProps {
	alt: string;
	src: string;
}

const Iframe = ({ alt, src }: IframeProps) => {
	return (
		<iframe
			className="rounded-xl"
			style={{ aspectRatio: "16/9" }}
			title={alt}
			src={src}
			width="100%"
			height="auto"
		/>
	);
};

export { Iframe, type IframeProps };
