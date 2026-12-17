import HomeManager from "./managers/HomeManager";
import AboutManager from "./managers/AboutManager";
import ProductsManager from "./managers/ProductsManager";
import ServicesManager from "./managers/ServicesManager";
import ProcessManager from "./managers/ProcessManager";
import PartnershipsManager from "./managers/PartnershipsManager";

export default function ContentManager({ resource }) {
  const managers = {
    home: HomeManager,
    about: AboutManager,
    products: ProductsManager,
    services: ServicesManager,
    process: ProcessManager,
    partnerships: PartnershipsManager,
  };
  const Manager = managers[resource];
  if (!Manager) return <div className="admin-page"><div className="admin-error">Modul CMS tidak ditemukan.</div></div>;
  return <Manager />;
}
