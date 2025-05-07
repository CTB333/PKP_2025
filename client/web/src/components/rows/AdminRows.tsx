import React from "react";
import { IAdmin } from "../../interfaces";
import { CardRows } from "./";
import { AdminCard } from "../cards";

type AdminRowsProps = {
  admins: IAdmin[];

  onPress?: (admin: IAdmin) => void;
};

export const AdminRows = ({ admins, onPress }: AdminRowsProps) => {
  return (
    <CardRows
      data={admins}
      mapRow={(admin) => (
        <AdminCard
          key={admin.adminId}
          admin={admin}
          onPress={() => onPress && onPress(admin)}
        />
      )}
    />
  );
};
