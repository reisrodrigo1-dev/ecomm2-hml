interface ApiSuccess<T> {
	ok: true;
	message: null;
	data: T;
}

interface ApiError {
	ok: false;
	message: string;
	data: null;
}

type ApiResponse<T> = ApiSuccess<T> | ApiError;
