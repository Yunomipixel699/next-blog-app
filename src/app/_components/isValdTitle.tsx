export const isValdTitle = (title: string): string => {
  if (title.trim().length > 50) {
    return "50文字以内で入力してください。";
  }
  return "";
};