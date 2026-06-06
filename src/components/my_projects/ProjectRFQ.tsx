import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PDF_URL from "../../assets/dummy-pdf_2.pdf";
const ProjectRFQ = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  return (
    <div className="space-y-8 md:p-6 p-4 md:space-y-8 bg-white rounded-[10px]">
      <div className="flex items-center gap-2">
        <span className="text-(--text-color-black) md:text-lg text-base font-normal">
          Project ID -
        </span>
        <span className="text-gray-900 text-lg font-normal">{id}</span>
      </div>

      <div className="bg-white rounded-lg space-y-8">
        {/* Quote Summary */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="text-gray-900 text-lg font-semibold">
              ✅ Quote Summary
            </h3>
          </div>
          <div className="space-y-2 pl-7">
            <h4 className="text-gray-900 font-semibold mb-2">
              Your Custom Steel Building Quote
            </h4>
            <ul className="list-disc pl-5 space-y-2 text-black">
              <li>Building Type: Workshop</li>
              <li>Dimensions: 30' × 40' × 12'</li>
              <li>Roof Style: Gable Roof</li>
              <li>
                Location: Dallas, TX (designed for 120 mph wind load, 20 psf
                snow load)
              </li>
              <li>Estimated Delivery: 4–6 weeks</li>
            </ul>
          </div>
        </div>

        {/* Estimated Price Range */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="text-gray-900 text-lg font-semibold">
              💰 Estimated Price Range
            </h3>
          </div>
          <div className="pl-7 space-y-2">
            <p className="md:text-2xl text-lg font-bold text-gray-900">
              $24,500 – $28,000
            </p>
            <p className="text-gray-600 text-sm">
              (This is an instant estimate based on your inputs. Final pricing
              will be confirmed after engineering review and foundation
              requirements.)
            </p>
          </div>
        </div>

        {/* What's Included */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="text-gray-900 text-lg font-semibold">
              📦 What’s Included
            </h3>
          </div>
          <div className="pl-7">
            <ul className="list-disc pl-5 space-y-2 text-black">
              <li>Pre-engineered steel frame</li>
              <li>Roof & wall panels (26-gauge, 30-year warranty)</li>
              <li>Trim & fasteners</li>
              <li>Detailed installation drawings</li>
              <li>Engineer-stamped plans (where required)</li>
            </ul>
          </div>
        </div>

        {/* Optional Add-Ons */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="text-gray-900 text-lg font-semibold">
              🛠 Optional Add-Ons
            </h3>
          </div>
          <div className="pl-7">
            <ul className="list-disc pl-5 space-y-2 text-black">
              <li>Roll-up doors</li>
              <li>Walk-in doors & windows</li>
              <li>Skylights</li>
              <li>Insulation package</li>
              <li>Color customization</li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 pt-4">
          <Button
            variant="outline"
            className="w-[200px] rounded-sm border-[#2563EB] text-[#2563EB] hover:bg-blue-50"
            onClick={() => navigate(-1)}
          >
            Back
          </Button>
          <Button
            asChild
            className="w-[240px] rounded-sm bg-[#2563EB] hover:bg-blue-700 text-white"
          >
            <a href={PDF_URL} download>
              Download PDF Quote
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectRFQ;
