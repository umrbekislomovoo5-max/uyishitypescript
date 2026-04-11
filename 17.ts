// Vazifa: API'dan keladigan javobni ifodalovchi interfeys tuzing. U data degan umumiy (generic) maydonga ega bo‘lishi kerak. Masalan: data: T, success: boolean.
interface ApiResponse<T> {
    data: T;
    success: boolean;
    message?: string; 
}
interface User {
    id: number;
    username: string;
}

const userResponse: ApiResponse<User> = {
    data: { id: 1, username: "ali_bek" },
    success: true
};