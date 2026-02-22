export default function Chat() {
  return (
    <div className="h-screen flex flex-col bg-gray-100">

      <div className="p-4 bg-black text-white font-semibold">
        AI Personal Secretary
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="bg-white p-3 rounded-xl w-fit">Hello 👋</div>

        <div className="bg-black text-white p-3 rounded-xl w-fit ml-auto">
          Hi assistant
        </div>
      </div>

      <div className="p-3 bg-white flex gap-2">
        <input
          className="flex-1 border rounded-xl px-3 py-2"
          placeholder="Ask anything..."
        />
        <button className="bg-black text-white px-4 rounded-xl">
          Send
        </button>
      </div>

    </div>
  );
}