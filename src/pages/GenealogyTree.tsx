import React, { useState, useEffect } from 'react';
import {
  Users,
  Activity,
  TrendingUp,
  Layers,
  X,
  ChevronDown,
  ChevronUp,
  DollarSign,
  Briefcase,
  Calendar,
} from 'lucide-react';

interface GenealogyStats {
  total_members: number;
  active_members: number;
  inactive_members: number;
  direct_referrals: number;
  total_levels: number;
}

interface TreeNode {
  id: number | string;
  name: string;
  user_code: string;
  status: 'active' | 'inactive';
  children?: TreeNode[];
  self_investment?: string;
  direct_business?: string;
  team_business?: string;
  joined_at?: string;
  first_investment_date?: string;
}

const GenealogyTree: React.FC = () => {
  const [treeData, setTreeData] = useState<TreeNode | null>(null);
  const [stats, setStats] = useState<GenealogyStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [expandedNodes, setExpandedNodes] = useState<Set<number | string>>(new Set());

  const API_BASE = 'https:// https://api.kuberagroup.in/api/api';

  useEffect(() => {
    fetchTreeData();
    fetchStats();
  }, []);

  const fetchTreeData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('auth_token');

      const res = await fetch(`${API_BASE}/genealogy/tree`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
      });

      const data = await res.json();

      if (data.status === 'success') {
        setTreeData(data.data);
        setExpandedNodes(new Set([data.data.id]));
      }
    } catch (error) {
      console.error('Error fetching tree data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('auth_token');

      const res = await fetch(`${API_BASE}/genealogy/stats`, {
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
      });

      const data = await res.json();

      if (data.status === 'success') {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const toggleNode = (nodeId: number | string) => {
    setExpandedNodes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  };

  const getInitials = (name: string | undefined): string => {
    if (!name) return 'U';
    const words = name.trim().split(' ');
    if (words.length === 1) return words[0].charAt(0).toUpperCase();
    return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
  };

  const TreeNodeComponent: React.FC<{ node: TreeNode; isRoot?: boolean }> = ({
    node,
    isRoot = false,
  }) => {
    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children && node.children.length > 0;
    const isActive = node.status === 'active';

    return (
      <div className="flex flex-col items-center">
        {/* Compact Node Card */}
        <div className="relative">
          <div
            onClick={() => setSelectedNode(node)}
            className={`relative bg-white rounded-xl shadow-lg border-2 transition-all duration-300 cursor-pointer hover:shadow-xl hover:scale-105 ${
              isActive ? 'border-green-500' : 'border-red-500'
            } ${isRoot ? 'ring-4 ring-indigo-400 ring-opacity-50' : ''}`}
            style={{ width: '100px' }}
          >
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white via-transparent to-transparent opacity-50 pointer-events-none"></div>

            {/* Status Badge */}
            <div
              className={`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full border-3 border-white shadow-md ${
                isActive ? 'bg-green-500' : 'bg-red-500'
              } animate-pulse`}
            ></div>

            {/* Avatar */}
            <div className="pt-3 pb-1 flex justify-center">
              <div
                className={`rounded-full flex items-center justify-center text-white font-bold shadow-lg ring-4 ring-white ring-opacity-70 w-12 h-12 text-base ${
                  isActive
                    ? 'bg-gradient-to-br from-emerald-400 to-teal-600'
                    : 'bg-gradient-to-br from-rose-400 to-pink-600'
                }`}
              >
                {getInitials(node.name)}
              </div>
            </div>

            {/* Name */}
            <div className="px-2 pb-0.5">
              <p className="text-xs font-bold text-gray-800 text-center truncate leading-tight">
                {node.name}
              </p>
            </div>

            {/* User ID */}
            <div className="px-2 pb-2">
              <p className="text-[10px] font-bold text-indigo-600 text-center tracking-wider">
                {node.user_code}
              </p>
            </div>

            {/* Children Count Badge */}
            {hasChildren && (
              <div className="absolute -bottom-2.5 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-black px-2.5 py-0.5 rounded-full shadow-md border border-white">
                  {node.children?.length ?? 0}
                </div>
              </div>
            )}
          </div>

          {/* Expand/Collapse Button */}
          {hasChildren && (
            <div className="flex justify-center mt-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleNode(node.id);
                }}
                className={`p-1.5 rounded-full shadow-md transition-all border border-white ${
                  isExpanded
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                    : 'bg-gray-400'
                }`}
              >
                {isExpanded ? (
                  <ChevronUp className="text-white" size={16} />
                ) : (
                  <ChevronDown className="text-white" size={16} />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Children */}
        {hasChildren && isExpanded && (
          <div className="relative mt-5">
            <div className="absolute top-0 left-1/2 w-0.5 h-5 bg-gradient-to-b from-indigo-300 to-transparent -translate-x-1/2"></div>

            <div className="flex flex-wrap justify-center gap-6 mt-5 px-2">
              {node.children!.map((child) => (
                <div key={child.id} className="relative">
                  <div className="absolute -top-5 left-1/2 w-0.5 h-5 bg-indigo-300 -translate-x-1/2"></div>
                  <TreeNodeComponent node={child} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-700 font-semibold text-lg">Loading Network Tree...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent text-center">
            Network Genealogy
          </h1>
          <p className="text-gray-600 text-sm mt-1 text-center">
            Your complete downline structure
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="bg-white border-b border-gray-100 shadow-sm sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 border border-blue-200">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <Users className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-blue-700 text-xs">Total</p>
                    <p className="text-lg font-bold text-blue-900">{stats.total_members}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-3 border border-green-200">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-green-500 rounded-lg">
                    <Activity className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-green-700 text-xs">Active</p>
                    <p className="text-lg font-bold text-green-900">{stats.active_members}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-3 border border-red-200">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-red-500 rounded-lg">
                    <Activity className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-red-700 text-xs">Inactive</p>
                    <p className="text-lg font-bold text-red-900">{stats.inactive_members}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 border border-purple-200">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-purple-500 rounded-lg">
                    <TrendingUp className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-purple-700 text-xs">Direct</p>
                    <p className="text-lg font-bold text-purple-900">{stats.direct_referrals}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-3 border border-orange-200 col-span-2 sm:col-span-3 lg:col-span-1">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-orange-500 rounded-lg">
                    <Layers className="text-white" size={16} />
                  </div>
                  <div>
                    <p className="text-orange-700 text-xs">Levels</p>
                    <p className="text-lg font-bold text-orange-900">{stats.total_levels}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tree Container */}
      <div className="max-w-full overflow-x-auto py-8 px-4">
        <div className="min-w-max flex justify-center">
          {treeData && <TreeNodeComponent node={treeData} isRoot={true} />}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedNode && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50 p-4"
          onClick={() => setSelectedNode(null)}
        >
          <div
            className="bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-5 rounded-t-3xl">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-xl font-bold">
                    {getInitials(selectedNode.name)}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">{selectedNode.name}</h2>
                    <p className="text-indigo-100 text-sm">{selectedNode.user_code}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedNode(null)}
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition"
                >
                  <X size={22} />
                </button>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex justify-center">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-bold ${
                    selectedNode.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {selectedNode.status === 'active' ? '● Active' : '● Inactive'}
                </span>
              </div>

              <div className="space-y-3">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center gap-3">
                    <DollarSign className="text-blue-600" size={20} />
                    <div>
                      <p className="text-blue-700 text-xs uppercase tracking-wide">Self Investment</p>
                      <p className="text-xl font-bold text-blue-900">
                        ₹{selectedNode.self_investment || '0.00'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="text-green-600" size={20} />
                    <div>
                      <p className="text-green-700 text-xs uppercase tracking-wide">Direct Business</p>
                      <p className="text-xl font-bold text-green-900">
                        ₹{selectedNode.direct_business || '0.00'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
                  <div className="flex items-center gap-3">
                    <Briefcase className="text-purple-600" size={20} />
                    <div>
                      <p className="text-purple-700 text-xs uppercase tracking-wide">Team Business</p>
                      <p className="text-xl font-bold text-purple-900">
                        ₹{selectedNode.team_business || '0.00'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-3 border border-orange-200 text-center">
                    <Calendar className="text-orange-600 mx-auto mb-1" size={16} />
                    <p className="text-orange-700 text-xs">Joined</p>
                    <p className="text-sm font-bold text-orange-900">
                      {selectedNode.joined_at || 'N/A'}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-3 border border-pink-200 text-center">
                    <Calendar className="text-pink-600 mx-auto mb-1" size={16} />
                    <p className="text-pink-700 text-xs">First Investment</p>
                    <p className="text-sm font-bold text-pink-900">
                      {selectedNode.first_investment_date || 'N/A'}
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-lg p-4 border border-indigo-200 text-center">
                  <Users className="text-indigo-600 mx-auto mb-2" size={24} />
                  <p className="text-indigo-700 text-xs uppercase tracking-wide">Direct Referrals</p>
                  <p className="text-2xl font-bold text-indigo-900">
                    {selectedNode.children?.length ?? 0}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GenealogyTree;