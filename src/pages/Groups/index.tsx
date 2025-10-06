import GroupInput from '@/components/InputFeilds/GroupInput';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setDeleteGroup, setGroupList } from '@/store';
import { useDeleteGroupMutation, useGroupDataQuery } from '@/store/api/groupsApi';
import { Button } from '@/stories/Button';
import { groupId, groupWithId } from '@/types';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Groups() {
    const [showInput, setShowInput] = useState<boolean>(false);
  const [delteMutation] = useDeleteGroupMutation();
  const [editGroup, setEditGroup] = useState<groupWithId | null>(null);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const groupList = useAppSelector((state) => state.data.GroupList);
  console.log(groupList);
  const { data, isLoading, isError, error, refetch } = useGroupDataQuery();

  useEffect(() => {
    if (data) {
      dispatch(setGroupList(data));
    }
    refetch()
  }, [data, dispatch]);

  const handleDelete = async (id: groupId) => {
    try {
      const result = await delteMutation(id).unwrap();
      if (result) {
        dispatch(setDeleteGroup(id));
        console.log(id);
        refetch();
      } else {
        console.log('Group could not be deleted');
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
   <div>
      <div className="bg-white w-full   ">
        <div className="flex justify-end m-4 ">
          <div className=" h-12 text-black  border-2 rounded-lg bg-blue-500 w-[150px]  flex items-center ">
            <button
              className=" flex text-sm  text-white"
              onClick={() => {
                setEditGroup(null);
                setShowInput(true);
              }}
            >
              <Plus className="h-4 w-3" />
              Add Group Titile{' '}
            </button>
          </div>
        </div>
  </div>
<div>
            <div>
          <div className="mt-4 px-4">
      <table className="table-auto w-full border-separate border-spacing-y-2">
        <thead>
          <tr className="bg-gray-100">
            <th className="text-left px-4 py-2">S.NO</th>
            <th className="text-left px-4 py-2">Group Name</th>
            <th className="text-left px-4 py-2"> Question Count</th>
            <th colSpan={3}></th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td className="text-gray-500">Loading...</td>
            </tr>
          ) : isError ? (
            <tr>
              <td className="text-red-500">Error: {JSON.stringify(error)}</td>
            </tr>
          ) : groupList && groupList.length > 0 ? (
            groupList.map((groups, idx) => (
              <tr key={groups.id} className="bg-white shadow-sm rounded">
                <td className="px-4 py-2">{idx + 1}</td>
                <td className="px-4 py-2">{groups.title}</td>
                <td className="px-4 py-2">{groups.questionscount}</td>
                <td>
                  <Button
                    label={'Delete'}
                    backgroundColor={'red'}
                    onClick={() => handleDelete({ id: groups.id })}
                  ></Button>
                </td>
                <td>
                 
                      <Button
                        label={'Edit'}
                        backgroundColor={'yellow'}
                        onClick={() => {
                          setEditGroup({ id: groups.id, title: groups.title });
                          setShowInput(true);
                        }}
                      />
                </td>
                <td>
                  <Button
                    label={'View'}
                    backgroundColor={'green'}
                    onClick={() =>
                      navigate(`/questions/${groups.id}`, { state: { title: groups.title } })
                    }
                    size={'small'}
                  ></Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="text-gray-500">No groups found.</td>
            </tr>
          )}
        </tbody>
      </table>
 </div>
  </div>
       </div>
 
       <div>
         {showInput && (
           <div>
             <GroupInput
               closeModal={() => setShowInput(false)}
               editData={editGroup ?? undefined}
               refetch={refetch}
             />
           </div>
         )}
       </div>
     </div>
  );
}
