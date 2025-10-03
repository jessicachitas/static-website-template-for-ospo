import { useState } from "react";
import Select from "react-select";
import Welcome from "@site/src/components/preview-components/Welcome";
import Welcome2 from "@site/src/components/preview-components/Welcome2";
import Welcome3 from "@site/src/components/preview-components/Welcome3";
import About from "@site/src/components/preview-components/About";
import About2 from "@site/src/components/preview-components/About2";
import About3 from "@site/src/components/preview-components/About3";
import Demo from "@site/src/components/preview-components/Demo";
import Install from "@site/src/components/preview-components/Install";
import styles from "./styles.module.css";

export default function Form({ onComponentSelect }) {
  // Options for each dropdown (react-select format)
  const welcomeOptions = [
    { value: "none", label: "None" },
    { value: "welcome1", label: "Welcome 1" },
    { value: "welcome2", label: "Welcome 2" },
    { value: "welcome3", label: "Welcome 3" },
  ];

  const aboutOptions = [
    { value: "none", label: "None" },
    { value: "about1", label: "About 1" },
    { value: "about2", label: "About 2" },
    { value: "about3", label: "About 3" },
  ];

  const demoOptions = [
    { value: "none", label: "None" },
    { value: "demo", label: "Demo" },
  ];

  const installOptions = [
    { value: "none", label: "None" },
    { value: "install", label: "Install" },
  ];

  // Separate state for each component type (react-select uses objects)
  const [welcomeSelection, setWelcomeSelection] = useState(welcomeOptions[0]);
  const [aboutSelection, setAboutSelection] = useState(aboutOptions[0]);
  const [demoSelection, setDemoSelection] = useState(demoOptions[0]);
  const [installSelection, setInstallSelection] = useState(installOptions[0]);

  const handleWelcomeChange = (selectedOption) => {
    setWelcomeSelection(selectedOption);
  };

  const handleAboutChange = (selectedOption) => {
    setAboutSelection(selectedOption);
  };

  const handleDemoChange = (selectedOption) => {
    setDemoSelection(selectedOption);
  };

  const handleInstallChange = (selectedOption) => {
    setInstallSelection(selectedOption);
  };

  // Function to get component by selection value
  const getComponent = (selection) => {
    switch (selection) {
      case "welcome1":
        return Welcome;
      case "welcome2":
        return Welcome2;
      case "welcome3":
        return Welcome3;
      case "about1":
        return About;
      case "about2":
        return About2;
      case "about3":
        return About3;
      case "demo":
        return Demo;
      case "install":
        return Install;
      default:
        return null;
    }
  };

  // Get all selected components
  const selectedComponents = [];
  if (welcomeSelection?.value !== "none")
    selectedComponents.push({
      component: getComponent(welcomeSelection.value),
      name: welcomeSelection.label,
    });
  if (aboutSelection?.value !== "none")
    selectedComponents.push({
      component: getComponent(aboutSelection.value),
      name: aboutSelection.label,
    });
  if (demoSelection?.value !== "none")
    selectedComponents.push({
      component: getComponent(demoSelection.value),
      name: demoSelection.label,
    });
  if (installSelection?.value !== "none")
    selectedComponents.push({
      component: getComponent(installSelection.value),
      name: installSelection.label,
    });

  // Check if any components are selected
  const hasSelections = selectedComponents.length > 0;

  // Render the form with separate dropdowns
  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h2>OSPO Static Website Builder</h2>
        <p>
          This website is to help you decide what features you would like on
          your website.
          <br />
          Select the features you would like to add to your website and a
          preview will generate below.
          <br />
          Take note of what sections you like and select them on the Google Form.
          <br />
          If there is a specific layout that you would like that is not featured
          here, please contact us and we will be happy to help you!
        </p>

        <br/>

        {/* Separate dropdowns in a grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            maxWidth: "800px",
            margin: "20px auto",
          }}
        >
          {/* Welcome Section */}
          <div>
            <h4 style={{ marginBottom: "10px" }}>
              Welcome Section
            </h4>
            <Select
              value={welcomeSelection}
              onChange={handleWelcomeChange}
              options={welcomeOptions}
              className={styles.reactSelect}
            />
          </div>

          {/* About Section */}
          <div>
            <h4 style={{ marginBottom: "10px"  }}>
              About Section
            </h4>
            <Select
              value={aboutSelection}
              onChange={handleAboutChange}
              options={aboutOptions}
              className={styles.reactSelect}
            />
          </div>

          {/* Demo Section */}
          <div>
            <h4 style={{ marginBottom: "10px" }}>
              Demo Section
            </h4>
            <Select
              value={demoSelection}
              onChange={handleDemoChange}
              options={demoOptions}
              className={styles.reactSelect}
            />
          </div>

          {/* Install Section */}
          <div>
            <h4 style={{ marginBottom: "10px" }}>
              Install Section
            </h4>
            <Select
              value={installSelection}
              onChange={handleInstallChange}
              options={installOptions}
              className={styles.reactSelect}
            />
          </div>
        </div>
      </div>

      {/* Preview Section - Original size components */}
      {hasSelections && (
        <div
          style={{
            marginTop: "30px",
            border: "2px dashed #ccc",
            borderRadius: "10px",
            padding: "20px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h3
            style={{
              textAlign: "center",
              marginBottom: "20px",
              color: "#666",
              fontSize: "18px",
            }}
          >
            Preview: {selectedComponents.map((item) => item.name).join(" + ")}
          </h3>
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "5px",
              overflow: "hidden",
            }}
          >
            {selectedComponents.map((item, index) => {
              const ComponentToRender = item.component;
              return ComponentToRender ? (
                <ComponentToRender key={index} />
              ) : null;
            })}
          </div>
          <div
            style={{
              textAlign: "center",
              marginTop: "10px",
              fontSize: "14px",
              color: "#888",
              fontStyle: "italic",
            }}
          >
            This is a live preview. Click "Show Selected Components" above for
            full page view.
          </div>
        </div>
      )}
    </div>
  );
}
