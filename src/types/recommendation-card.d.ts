interface RecomendationCard {
	id: number;
	title: string;
	courseName: string;
	subtitle: string;
	content: {
		emoji: string;
		text: string;
		hightlighted?: boolean;
	}[];
	recommended?: boolean;
	recommendedText?: string;
}
