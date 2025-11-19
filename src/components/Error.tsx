interface ErrorProps {
  message?: string;
}

export const Error = ({ message = '发生错误，请稍后重试' }: ErrorProps) => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="text-red-600 text-xl font-bold mb-2">错误</div>
        <p className="text-gray-600">{message}</p>
      </div>
    </div>
  );
};



