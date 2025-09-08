import EnhancedFooter from "@/components/(frontend)/global/Footer/EnhancedFooter";

export default function FooterDemoPage() {
  // Use empty array for demo - the footer will show the default Policy Info and About Company sections
  const sampleFooterSections: any[] = [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Demo Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Enhanced Footer Demo
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            This page demonstrates the enhanced footer component with all the features 
            including the &quot;Why Choose Us&quot; section, floriwish logo, and floating action buttons.
          </p>
        </div>

        {/* Sample Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-3">Feature 1</h3>
            <p className="text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-3">Feature 2</h3>
            <p className="text-gray-600">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco 
              laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-3">Feature 3</h3>
            <p className="text-gray-600">
              Duis aute irure dolor in reprehenderit in voluptate velit 
              esse cillum dolore eu fugiat nulla pariatur.
            </p>
          </div>
        </div>

        {/* More Content to Show Footer */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-16">
          <h2 className="text-2xl font-bold mb-4">About Our Service</h2>
          <p className="text-gray-600 mb-4">
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui 
            officia deserunt mollit anim id est laborum. Sed ut perspiciatis 
            unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
          </p>
          <p className="text-gray-600">
            Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et 
            quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam 
            voluptatem quia voluptas sit aspernatur aut odit aut fugit.
          </p>
        </div>
      </div>

      {/* Enhanced Footer */}
      <EnhancedFooter footerSections={sampleFooterSections} />
    </div>
  );
}
