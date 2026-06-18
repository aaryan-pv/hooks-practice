import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";

import type { User } from "../types/user";
import { usePrevious } from "../hooks/usePrevious";
import {
  computeUserStats,
} from "../utils/expensiveUserStats";

type UserRowProps = {
  user: User;
  onSelect: (userId: number) => void;
};

const UserRow = React.memo(function UserRow({
  user,
  onSelect,
}: UserRowProps) {
  const renderCount = useRef(0);

  renderCount.current++;

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h4>{user.name}</h4>

      <p>Email: {user.email}</p>

      <p>Role: {user.role}</p>

      <p>
        Status: {user.isActive ? "Active" : "Inactive"}
      </p>

      <p>Render Count: {renderCount.current}</p>

      <button onClick={() => onSelect(user.id)}>
        Select User
      </button>
    </div>
  );
});

type MemoizedUserListProps = {
  users: User[];
};

export function MemoizedUserList({
  users,
}: MemoizedUserListProps) {
  const [selectedUserId, setSelectedUserId] =
    useState<number | null>(null);

  const [tick, setTick] = useState(0);

  // Required useMemo
  const stats = useMemo(
    () => computeUserStats(users),
    [users]
  );

  const previousSelection =
    usePrevious(selectedUserId);

  // Required useCallback
  const handleSelect = useCallback(
    (userId: number) => {
      setSelectedUserId(userId);
    },
    []
  );

  return (
    <div>
      <h2>Memoized User List</h2>

      <button
        onClick={() =>
          setTick((prev) => prev + 1)
        }
      >
        Tick ({tick})
      </button>

      <hr />

      <h3>User Stats</h3>

      <p>Total Users: {stats.total}</p>

      <p>Active Users: {stats.activeCount}</p>

      <p>Admins: {stats.roleCounts.admin}</p>

      <p>
        Annotators: {stats.roleCounts.annotator}
      </p>

      <p>
        Verifiers: {stats.roleCounts.verifier}
      </p>

      <hr />

      <p>
        Selected User:{" "}
        {selectedUserId ?? "None"}
      </p>

      <p>
        Previous Selection:{" "}
        {previousSelection ?? "None"}
      </p>

      <hr />

      {users.map((user) => (
        <UserRow
          key={user.id}
          user={user}
          onSelect={handleSelect}
        />
      ))}
    </div>
  );
}