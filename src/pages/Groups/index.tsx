import GroupInput from '@/components/InputFeilds/GroupInput';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setDeleteGroup, setGroupList } from '@/store';
import { useDeleteGroupMutation, useGroupDataQuery } from '@/store/api/groupsApi';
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
    refetch();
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
    <>  
        <div className="flex justify-end m-4 ">
          <div className=" h-12  hover:text-black  border-2  hover:bg-[#f3fc47] w-[150px]  flex items-center justify-center bg-[#2ee827]/10 text-[#2ee827] border-none rounded-r-3xl rounded-l-3xl">
            <button
              className=" flex text-sm  font-bold "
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
    
     
        <div>
          <div className="mt-4 px-4">
            <table className="table-auto w-full border-separate border-spacing-y-2">
              <thead>
                <tr className=" bg-black/60 text-white text-xs ">
                  <th className="text-left px-4 py-4 ">S.NO</th>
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
                    <tr key={groups.id} className="text-white shadow-sm rounded-xl font-semibold bg-[#0d0a0d] text-sm">
                      <td className="px-4 py-2 text-sm">{idx + 1}</td>
                      <td className="px-4 py-2">{groups.title}</td>
                      <td className="px-4 py-2">{groups.questionscount}</td>

                      <div className="flex gap-8 justify-center p-1">
                        <div >
                          {' '}
                          <Button
                            variant={'delete'}
                            onClick={() => handleDelete({ id: groups.id })}
                          >
                            Delete
                          </Button>
                        </div>

                        <div>
                          {' '}
                          <Button
                            variant={'edit'}
                            onClick={() => {
                              setEditGroup({ id: groups.id, title: groups.title });
                              setShowInput(true);
                            }}
                          >
                            Edit
                          </Button>
                        </div>

                        <div>
                          <Button
                            variant={'submit'}
                            onClick={() =>
                              navigate(`/questions/${groups.id}`, {
                                state: { title: groups.title },
                              })
                            }
                          >
                            View
                          </Button>
                        </div>
                      </div>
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
    </>
  );
}
