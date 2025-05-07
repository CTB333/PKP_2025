import { useSessionStorage, useTimeoutEffect } from ".";
import { useAdminsContext } from "../../providers";
import { useAdminStore } from "../../stores";

export const useAdminRefresh = () => {
  const [adminId] = useSessionStorage("adminId");

  const { admins } = useAdminsContext();

  const { admin: storedAdmin, setAdmin } = useAdminStore();

  useTimeoutEffect(
    () => {
      findAdmin();
    },
    [admins.length, adminId],
    250
  );

  const findAdmin = () => {
    const admin = admins.find((admin) => admin.adminId === adminId);

    if (!admin || storedAdmin) {
      return;
    }

    setAdmin(admin);
  };
};
