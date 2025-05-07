import { CardRows } from "./";
import { IUser } from "../../interfaces";
import { UserCard } from "../cards";

type UserRowsProps = {
  users: IUser[];
  onPress?: (user: IUser) => void;
};

export const UserRows = ({ users, onPress }: UserRowsProps) => {
  return (
    <CardRows
      data={users}
      mapRow={(user) => (
        <UserCard
          key={user.userId}
          user={user}
          onPress={() => onPress && onPress(user)}
        />
      )}
    />
  );
};
