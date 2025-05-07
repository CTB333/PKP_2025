import { useAdminsContext } from "../../../providers";
import { useNavigate } from "react-router";
import { IAdmin } from "../../../interfaces";

export const useAdminsPage = () => {
  const { admins, loading, getAdmins } = useAdminsContext();
  const navigate = useNavigate();

  const reload = () => {
    getAdmins();
  };

  const toAdmin = (admin: IAdmin) => {
    navigate(`/admin/admins/${admin.adminId}`);
  };

  return {
    admins,
    loading,

    reload,
    toAdmin,
  };
};
