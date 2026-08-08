export const Result = {
  Success(data) {
    return {
      isSuccess: true,
      data: data,
    };
  },
  Failure(error) {
    return {
      isSuccess: false,
      error: error,
    };
  },
};

export async function safeFetch(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      return Result.Failure(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return Result.Success(data);
  } catch (err) {
    return Result.Failure("Network failure. Please check your connection.");
  }
}