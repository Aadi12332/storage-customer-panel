import TitleSubtitle from "../common_components/TitleSubtitle";

const ScannedPage = () => {

  return (
    <div className="p-5 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <TitleSubtitle
          title="QR Label Scanned"
          subtitle="Bundle Details — BND-001"
        />
        <div className="flex items-center gap-4">
          <button
            className="ml-auto flex w-fit min-w-[128px] items-center gap-2 rounded-lg bg-(--button-bg-primary-color) px-4 py-2.5 text-sm font-normal text-white transition-opacity hover:opacity-90 lg:mt-2"
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScannedPage;
